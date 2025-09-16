
const DECLINE_MESSAGES = {
  generic_decline: "La tarjeta fue rechazada por el banco emisor.",
  insufficient_funds: "Fondos insuficientes en la tarjeta.",
  lost_card: "La tarjeta está reportada como extraviada.",
  stolen_card: "La tarjeta está reportada como robada.",
  do_not_honor: "El banco emisor no aprobó la transacción.",
  transaction_not_allowed: "La transacción no está permitida por el emisor.",
};

function humanMessageFromStripeError(err) {
  if (!err) return "Ocurrió un error desconocido";
  if (err.decline_code && DECLINE_MESSAGES[err.decline_code]) {
    return DECLINE_MESSAGES[err.decline_code];
  }
  if (err.message) return err.message;
  return "El pago fue rechazado. Intenta con otra tarjeta.";
}


export async function StripeConection(formdata, pay_target, stripe) {
    const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: pay_target.type || 'card',
        card: pay_target.card, // SOLO el cardNumber Element
        billing_details: {
            name:  formdata.name,
            email: formdata.email,
            phone: formdata.phone,
        },
    });

    if (error) {
        console.error("Error creating payment method:", error);
        return { ok: false, error };
    }
    else{
        const {error, paymentIntent} = await confirmCardPayment(formdata.client_secret, paymentMethod.id, stripe);
        if (error) {
            console.error("Error confirming payment:", error);
            return { ok: false, error };
        } else {
            return { ok: true, paymentIntent };
        }
    }
}

async function confirmCardPayment(client_secret, payment_method_id, stripe) {
    const { error, paymentIntent } = await stripe.confirmCardPayment(client_secret, {
        payment_method: payment_method_id,
    });
    if (error) {
        console.error("Error confirming card payment:", error);
        return { ok: false, error };
    } else {
        return { ok: true, paymentIntent };
    }
}