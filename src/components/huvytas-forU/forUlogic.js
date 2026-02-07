const DECLINE_MESSAGES = {
  generic_decline: "La tarjeta fue rechazada por el banco emisor.",
  insufficient_funds: "Fondos insuficientes en la tarjeta.",
  lost_card: "La tarjeta está reportada como extraviada.",
  stolen_card: "La tarjeta está reportada como robada.",
  expired_card: "La tarjeta ha expirado.",
  incorrect_cvc: "El código de seguridad (CVC) es incorrecto.",
  processing_error: "Ocurrió un error de procesamiento, intenta de nuevo.",
  incorrect_number: "El número de la tarjeta es incorrecto.",
  card_velocity_exceeded: "Se excedió el límite de intentos permitidos.",
};

export function humanMessageFromStripeError(error) {
    if (!error) return null;

    if (error.decline_code && DECLINE_MESSAGES[error.decline_code]) {
        return DECLINE_MESSAGES[error.decline_code];
    }

    if (typeof error === 'string') {
        const clean = error.replace(/^Request\s+\w+:\s*/, '');
        return clean;
    }

    if (error.message) {
        const clean = error.message.replace(/^Request\s+\w+:\s*/, '');
        return clean;
    }
    return true;
}

export async function StripeConection(formdata, pay_target, stripe) {
  try {
    const { error: pmError, paymentMethod } = await stripe.createPaymentMethod({
      type: pay_target.type || "card",
      card: pay_target.card,
      billing_details: {
        name:  `${formdata.name} ${formdata.surname}`,
        email: formdata.email,
        phone: formdata.phone
      }
    });
    if (pmError) {
      return { ok: false, error: humanMessageFromStripeError(pmError) };
    }

    const createIntentRes = await fetch(
      `${import.meta.env.VITE_API_URL}/FourYouLambda`,
      {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ payment_method_id: paymentMethod.id, amount: formdata.amount})
      }
    );
    if (!createIntentRes.ok) {
      const text = await createIntentRes.text().catch(() => "");
      return { ok: false, error: `Backend error (${createIntentRes.status}): ${text}` };
    }
    const intentData = await createIntentRes.json();
    if (!intentData.client_secret) {
      return { ok: false, error: intentData.error || "No client_secret returned" };
    }

    const { error: confirmError, paymentIntent } =
      await stripe.confirmCardPayment(intentData.client_secret);
    if (confirmError) {
      return { ok: false, error: humanMessageFromStripeError(confirmError) };
    }
    if (paymentIntent.status !== "succeeded") {
      return { ok: false, error: paymentIntent.status };
    }

    const expirationDate = new Date();
    expirationDate.setMonth(expirationDate.getMonth() + 1);

    const createProdRes = await fetch(
      `${import.meta.env.VITE_API_URL}/FourYouLambda`,
      {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({
          action:    "create_product",
          intent_id: paymentIntent.id,
          Name: formdata.name,
          Surname: formdata.surname,
          Email: formdata.email,
          Phone: formdata.phone,
          ExpirationDate: expirationDate.toISOString()
        })
      }
    );
    if (!createProdRes.ok) {
      const text = await createProdRes.text().catch(() => "");
      return { ok: false, error: `Post-payment error (${createProdRes.status}): ${text}` };
    }
    const prodData = await createProdRes.json();
    if (prodData.error) {
      return { ok: false, error: prodData.error };
    }

    if (!prodData.payment || !prodData.product) {
      return { ok: false, error: "Hubo un problema de nuestra parte. Contacta a soporte." };
    }

    return {
    ok: true,
    paymentIntent: prodData.payment.payment_id,
    receiptUrl:    prodData.payment.receipt_url,
    productId:     prodData.product.product_id,
    cykadasKey:    prodData.product.cykadas_key

    };

  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
}
