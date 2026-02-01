
const DECLINE_MESSAGES = {
  generic_decline: "La tarjeta fue rechazada por el banco emisor.",
  insufficient_funds: "Fondos insuficientes en la tarjeta.",
  lost_card: "La tarjeta está reportada como extraviada.",
  stolen_card: "La tarjeta está reportada como robada.",
  do_not_honor: "El banco emisor no aprobó la transacción.",
  transaction_not_allowed: "La transacción no está permitida por el emisor.",
};

function humanMessageFromStripeError(error) {
    return error
}

export async function StripeConection(formdata, pay_target, stripe) {
  try {
    //  crea PaymentMethod
    const { error: pmError, paymentMethod } = await stripe.createPaymentMethod({
      type: pay_target.type || "card",
      card: pay_target.card,
      billing_details: {
        name:  formdata.name,
        email: formdata.email,
        phone: formdata.phone
      }
    });
    if (pmError) {
      return { ok: false, error: humanMessageFromStripeError(pmError) };
    }

    //  crea PaymentIntent en  Lambda
    const createIntentRes = await fetch(
      `${import.meta.env.VITE_API_URL}/NortonLambda`,
      {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ payment_method_id: paymentMethod.id })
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

    // Confirma el pago en stripejs
    const { error: confirmError, paymentIntent } =
      await stripe.confirmCardPayment(intentData.client_secret);
    if (confirmError) {
      return { ok: false, error: humanMessageFromStripeError(confirmError) };
    }
    if (paymentIntent.status !== "succeeded") {
      return { ok: false, error: paymentIntent.status };
    }

    //  Crea el producto y envia a la cykadas
    const createProdRes = await fetch(
      `${import.meta.env.VITE_API_URL}/NortonLambda`,
      {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({
          action:    "create_product",
          intent_id: paymentIntent.id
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

    // exito devuelve pago y producto
    return {
    ok: true,
    paymentIntent: prodData.payment.payment_id,     // ID del cargo Stripe
    receiptUrl:    prodData.payment.receipt_url,     // URL del recibo
    productId:     prodData.product.product_id,      // ID de producto CyKadas
    cykadasKey:    prodData.product.cykadas_key     // Licencia CyKadas

    };


  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
}
