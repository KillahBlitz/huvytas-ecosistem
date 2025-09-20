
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

function translateMessage(msg) {
  const translations = [
        { en: 'Your card was declined.', es: 'La tarjeta fue rechazada por el banco emisor.' },
        { en: 'Your card has insufficient funds.', es: 'Fondos insuficientes en la tarjeta.' },
        { en: 'Your card has expired.', es: 'La tarjeta ha expirado.' },
        { en: 'Your card number is incorrect.', es: 'El número de la tarjeta es incorrecto.' },
        { en: "Your card's security code is incorrect.", es: 'El código de seguridad (CVC) es incorrecto.' },
        { en: 'Your card was reported lost.', es: 'La tarjeta está reportada como extraviada.' },
        { en: 'Your card was reported stolen.', es: 'La tarjeta está reportada como robada.' },
        { en: 'An error occurred while processing your card.', es: 'Ocurrió un error de procesamiento, intenta de nuevo.' },
        { en: 'Your card was declined for making repeated attempts too frequently or exceeding its amount limit.', es: 'Se excedió el límite de intentos permitidos.' },
        { en: 'Do not honor', es: 'El banco emisor no aprobó la transacción.' },
        { en: 'Transaction not allowed', es: 'La transacción no está permitida por el emisor.' }
    ];
  for (const t of translations) {
    if (msg.includes(t.en)) return t.es;
  }
  if(msg ==="LOST CONECTION ERRROR"){
    return true;
  }
  return msg;
}


export function humanMessageFromStripeError(error) {
    if (!error) return null;

    if (error.decline_code && DECLINE_MESSAGES[error.decline_code]) {
        return DECLINE_MESSAGES[error.decline_code];
    }

    if (typeof error === 'string') {
        const clean = error.replace(/^Request\s+\w+:\s*/, '');
        return translateMessage(clean);
    }

    if (error.message) {
        const clean = error.message.replace(/^Request\s+\w+:\s*/, '');
        return translateMessage(clean);
    }

    return "Ocurrió un error con el pago.";
}

export function isGenericError(error) {
  if (!error) return false;
  const normalized = String(error).toLowerCase();


  if (normalized.includes("lost conection error")) return true;

  if (normalized.includes("backend error")) return true;

  if (normalized.includes("failed to fetch")) return true;
  if (normalized.includes("network error")) return true;
  if (normalized.includes("cors")) return true;

  return false;
}


export async function StripeConection(formdata, pay_target, stripe) {
    const { pmError, paymentMethod } = await stripe.createPaymentMethod({
        type: pay_target.type || 'card',
        card: pay_target.card,
        billing_details: {
            name:  formdata.name,
            email: formdata.email,
            phone: formdata.phone,
        },
    });

    if (pmError) {
      return { ok: false, error: humanMessageFromStripeError(pmError) };
    }
    
    if (!paymentMethod) {
      return { ok: false, error: "Datos no Validos, Intentalo de nuevo" };
    }

    const { error: confirmError, data } = await confirmCardPayment(paymentMethod.id, stripe);
    if (confirmError) {
        return { ok: false, error: confirmError };
    }
    return { ok: true, data };
}

async function confirmCardPayment(payment_method_id, stripe) {
  try {
    const createIntentRes = await fetch(
      `${import.meta.env.VITE_API_URL}/NortonLambda`,
      {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ payment_method_id: payment_method_id })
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

    const data = {
        paymentIntent: prodData.payment.payment_id,
        receiptUrl:    prodData.payment.receipt_url,    
        productId:     prodData.product.products?.[0]?.product_id, 
        cykadasKey:    prodData.product.products?.[0]?.code_product 
    }
    return {
          ok: true,
          data
    };


  } catch (err) {
    return { ok: false, error: "LOST CONECTION ERRROR" };
  }
}

