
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
    else{
        const {error, paymentIntent} = await confirmCardPayment(paymentMethod.id);
        humanMessageFromStripeError(error);
    }
}

async function confirmCardPayment(payment_method_id) {
    //llamo a mi backend para crear el payment intent para confirmar el pago CREAR VARIABLE DE ENTORNO EN EL ENLACE
    const response = await fetch("https://rk34o4op1c.execute-api.us-east-1.amazonaws.com/dev/NortonLambda", {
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