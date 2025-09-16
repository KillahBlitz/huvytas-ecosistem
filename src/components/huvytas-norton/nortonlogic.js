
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
  //do_not_honor: "El banco emisor no aprobó la transacción.",
  //transaction_not_allowed: "La transacción no está permitida por el emisor."
};


export function humanMessageFromStripeError(error) {
    if (!error) return null;

    if (error.decline_code && DECLINE_MESSAGES[error.decline_code]) {
        return DECLINE_MESSAGES[error.decline_code];
    }

    if (error.code && DECLINE_MESSAGES[error.code]) {
        return DECLINE_MESSAGES[error.code];
    }

    return error.message || "Ocurrió un error con el pago.";
}

export async function StripeConection(formdata, pay_target, stripe) {
    const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: pay_target.type || 'card',
        card: pay_target.card,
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

    const { error: confirmError, paymentIntent } = await confirmCardPayment(paymentMethod.id);
    if (confirmError) {
        return { ok: false, error: confirmError };
    }
    return { ok: true, paymentIntent };
}

async function confirmCardPayment(payment_method_id) {
    //llamo a mi backend para crear el payment intent para confirmar el pago CREAR VARIABLE DE ENTORNO EN EL ENLACE
    const response = await fetch(`${import.meta.env.VITE_API_URL}/NortonLambda`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ payment_method_id})
    });
    const data = await response.json();
    if (data.status !== 'succeeded') {
        return { error: data.details };
    }
    return data;
}