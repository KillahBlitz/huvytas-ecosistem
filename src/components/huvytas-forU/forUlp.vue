<template>
    <div id="forULP">
        <div id="template">
            <img class="logo" src="../../assets/forUmedia/Logo4you.png"/>
            <div class="box" id="demostration">
                <div class="container">
                    <h1 id="title">La forma mas facil de<br/>proteger a tu familia en internet.</h1>
                    <p class="subtitle">Una sola suite con multiples servicios de ciberseguridad</p>
                    <img id="ImageDemo" src="../../assets/forUmedia/BannerLP.jpg" />
                </div>
                <div id="price" class="container mt-3">
                    <h3 class="text-center mb-2"> Protege hasta 10 dispositivos por mes</h3>
                    <div class="row justify-content-center mt-4">
                        <div class="col-5 nonoffer-box text-center fw-bold">
                            <div>Precio normal: $315 MXN</div>
                            <div class="iva-note">(IVA incluido)</div>
                        </div>
                        <div class="col-5 offer-box text-center fw-bold">
                            <div>🔥Oferta Especial: $250 MXN</div>
                            <div class="iva-note">(IVA incluido)</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="box" id="benefits">
                <h2 class="fs-6 ms-2 mb-1"><b>  Beneficios</b></h2>
                <div class="benefits-container">
                    <div class="containerb">
                        <div class="benefit-item d-flex flex-column text-center justify-content-center align-items-center">
                            <div class="circle-glow d-flex justify-content-center align-items-center mx-auto">
                                <div class="circle-flow">
                                    <img class="icon" src="../../assets/forUmedia/ParentalControlIcon.png" alt="Control parental avanzado" />
                                </div>
                            </div>
                            <div class="text-benefit">
                                <p>Control parental avanzado</p>
                            </div>
                        </div>
                    </div>
                    <div class="containerb">
                        <div class="benefit-item d-flex flex-column text-center justify-content-center align-items-center">
                            <div class="circle-glow d-flex justify-content-center align-items-center mx-auto">
                                <div class="circle-flow">
                                    <img class="icon" src="../../assets/forUmedia/IdentityMonitoringIcon.png" alt="Monitoreo de identidad" />
                                </div>
                            </div>
                            <div class="text-benefit">
                                <p>Monitoreo de identidad</p>
                            </div>
                        </div>
                    </div>
                    <div class="containerb">
                        <div class="benefit-item d-flex flex-column text-center justify-content-center align-items-center">
                            <div class="circle-glow d-flex justify-content-center align-items-center mx-auto">
                                <div class="circle-flow">
                                    <img class="icon" src="../../assets/forUmedia/RemoteEraseIcon.png" alt="Localización y borrado remoto" />
                                </div>
                            </div>
                            <div class="text-benefit">
                                <p>Localización y borrado remoto</p>
                            </div>
                        </div>
                    </div>
                    <div class="containerb">
                        <div class="benefit-item d-flex flex-column text-center justify-content-center align-items-center">
                            <div class="circle-glow d-flex justify-content-center align-items-center mx-auto">
                                <div class="circle-flow">
                                    <img class="icon" src="../../assets/forUmedia/RightToBeForgottenIcon.png" alt="Derecho al olvido" />
                                </div>
                            </div>
                            <div class="text-benefit">
                                <p>Derecho al olvido</p>
                            </div>
                        </div>
                    </div>
                    <div class="containerb">
                        <div class="benefit-item d-flex flex-column text-center justify-content-center align-items-center">
                            <div class="circle-glow d-flex justify-content-center align-items-center mx-auto">
                                <div class="circle-flow">
                                    <img class="icon" src="../../assets/forUmedia/consultingIcon.png" alt="Asesoría 24/7" />
                                </div>
                            </div>
                            <div class="text-benefit">
                                <p>Asesoría 24/7</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div id='card-element' class="mt-0">
                <div v-if="!orderId">
                     <div v-if="paymentError" class="success-blur-container mt-4" @click="paymentError = null">
                        <div class="success-blur-card" @click.stop>
                            <img src="../../assets/nortonmedia/icons8-cancel-50.svg" alt="cross out error" class="error-blur-icon"/>
                            <p class="success-blur-note">{{ typeof paymentError === 'string' ? paymentError : 'Hubo un error al realizar la compra, inténtelo más tarde' }}</p>
                            <div class="success-blur-contact">
                                <p>Para soporte, contáctanos en:<br>
                                <a href="mailto:contacto@huvytas.com">contacto@huvytas.com</a>
                                </p>
                            </div>
                        </div>
                    </div>
                <form v-else class="p-3" @submit.prevent="InitStripe()">
                    <div class="mb-3 form-wrapper">
                        <input 
                        type="text" 
                        class="form-control input-custom" 
                        id="number_phone"
                        maxlength="10" 
                        v-model="form.number_phone" 
                        placeholder="Número de teléfono"
                        inputmode="numeric"
                        autocomplete="tel"
                        @input="maskphone"
                        required
                        />
                    </div>
                    <div class="mb-3 form-wrapper">
                         <input 
                         type="email" 
                         class="form-control input-custom" 
                         id="email" 
                         v-model="form.email" 
                         placeholder="Correo electrónico" 
                         autocomplete="email"
                         required/>
                    </div>
                    <div class="mb-3 form-wrapper">
                         <input 
                         type="text" 
                         class="form-control input-custom" 
                         id="name" 
                         v-model="form.name" 
                         placeholder="Nombre" 
                         autocomplete="given-name"
                         required/>
                    </div>
                    <div class="mb-3 form-wrapper">
                         <input 
                         type="text" 
                         class="form-control input-custom" 
                         id="surname" 
                         v-model="form.surname" 
                         placeholder="Apellido" 
                         autocomplete="family-name"
                         required/>
                    </div>
                    <div class="mb-3 form-wrapper">
                        <div class="input-group input-custom-group">
                            <span class="input-custom input-group-text card-icon" id="card-addon">
                                <img src="../../assets/forUmedia/credit-card-outline.svg" width="34" height="22" alt="Tarjeta" />
                            </span>
                            <div id="card-number" class="form-control input-custom" ></div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-6 mb-3">
                            <div class="input-flow">
                                <div id="card-expiry" class="form-control input-custom"></div>                         
                            </div>
                        </div>
                        <div class="col-6 mb-3">
                            <div class="input-flow">
                                <div id="card-cvc" class="form-control input-custom"></div>
                            </div>
                        </div>
                    </div>
                    <div class="row ms-1">
                        <div class="col-1">
                            <input
                            type="checkbox"
                            class="form-check-input"
                            id="termsCheck" 
                            v-model="termsAccepted">
                        </div>
                        <div class="col-11">
                            <p>Acepto los <a href="/Terminos-y-Condiciones-Norton.pdf" target="_blank" rel="noopener noreferrer">terminos y condiciones</a></p>
                        </div>
                    </div>
                   <button 
                    type="submit" 
                    class="btn w-100 fw-bold confirm-btn"
                    :disabled="!isFormValid || loading"
                    >
                        {{ loading ? 'Procesando...' : 'Suscribirse' }}
                    </button>
                </form>
                </div>
                <div v-else class="success-blur-container mt-4">
                     <div class="success-blur-card">
                        <img src="../../assets/nortonmedia/icons8-check.svg" alt="check success" class="success-blur-icon"/>
                        <h3 class="success-blur-title">¡Compra exitosa!</h3>
                        <p class="success-blur-detail"><!-- cambiar por las recibidas de 4you-->
                            <span class="success-blur-note"> En breve recibiras un correo con el link para iniciar la descarga de tu licencia Norton</span><br /><br>
                            <span class="success-blur-note">Id de pago:</span><br>{{ paymentIntent }}<br>
                            <span class="success-blur-note">Id de producto:</span><br>{{ productId }}<br>
                            <span class="success-blur-note">Key de producto:</span><br>{{ cykadasKey }}<br>
                            <span class="success-note">Consulta tu nota de pago </span><a :href="receiptUrl" class="success-blur-link" target="_blank" rel="noopener" >aquí</a>
                        </p>
                        <div class="success-blur-contact">
                            <p>Para factura, contáctanos en:<br><a href="mailto:facturacion@huvytas.com">facturacion@huvytas.com</a></p>
                            <p>Para soporte, contáctanos en:<br><a href="mailto:contacto@huvytas.com">contacto@huvytas.com</a></p>
                        </div>
                    </div>
                </div>

                
            </div>
            <div>
                <footer></footer>
            </div> 
        </div>
    </div>
</template>
<style scoped src="./forUlp.css"></style>

<script>
import { loadStripe } from '@stripe/stripe-js';
import { StripeConection } from './forUlogic.js';

export default {
  name: 'FourYouLP',
  data() {
    return {
      price: 215,
      form: {
        email: '',
        name: '',
        surname: '',
        number_phone: '',
      },
      termsAccepted: false,
      loading: false,
      orderId: null,
      paymentError: null,
      paymentIntent: null,
      productId: null,
      cykadasKey: null,
      receiptUrl: null,
      stripe: null,
      elements: null,
      elNumber: null,
      elExpiry: null,
            elCvc: null
    }
  },
  computed: {
    isFormValid() {
      return (
        this.form.email &&
        this.form.name &&
        this.form.surname &&
        this.form.number_phone &&
        this.termsAccepted
      )
    }
  },
  async mounted() {
        const stripeKey = import.meta.env.VITE_PK_KEY_STRIPE;
        if (!stripeKey) {
            console.warn('Missing Stripe public key (VITE_PK_KEY_STRIPE). Skipping Stripe init.');
            return;
        }
        this.stripe = await loadStripe(stripeKey);
        this.elements = this.stripe.elements();

    const style = {
      base: {
        color: '#32325d',
        fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
        fontSmoothing: 'antialiased',
        fontSize: '16px',
        '::placeholder': {
          color: '#aab7c4'
        }
      },
      invalid: {
        color: '#fa755a',
        iconColor: '#fa755a'
      }
    };

    this.elNumber = this.elements.create('cardNumber', { style });
    this.elNumber.mount('#card-number');

    this.elExpiry = this.elements.create('cardExpiry', { style });
    this.elExpiry.mount('#card-expiry');

    this.elCvc = this.elements.create('cardCvc', { style });
    this.elCvc.mount('#card-cvc');

    const numberWrapper = this.$el.querySelector('.input-custom-group')
    const expiryWrapper = this.$el.querySelector('#card-expiry').parentElement
    const cvcWrapper = this.$el.querySelector('#card-cvc').parentElement    

    this.elNumber.on('focus', () => numberWrapper.classList.add('is-focused'))
    this.elNumber.on('blur',  () => numberWrapper.classList.remove('is-focused'))

    this.elExpiry.on('focus', () => expiryWrapper.classList.add('is-focused'))
    this.elExpiry.on('blur',  () => expiryWrapper.classList.remove('is-focused'))

    this.elCvc.on('focus', () => cvcWrapper.classList.add('is-focused'))
    this.elCvc.on('blur',  () => cvcWrapper.classList.remove('is-focused'))
  },
  methods: {
    maskphone(e) {
      let value = e.target.value.replace(/\D/g, "");
      value = value.slice(0, 10);
      e.target.value = value;
      this.form.number_phone = value;
    },
    async InitStripe() {

        if (!this.isFormValid) {
            alert("Por favor, completa todos los campos y acepta los términos.");
            return;
        }

        this.loading = true;

        const data = {
            name: this.form.name,
            surname: this.form.surname,
            email: this.form.email,
            phone: this.form.number_phone,
            amount: this.price * 100, 
            currency: 'mxn',
        }
        const pay_target = {
            type: 'card',
            card: this.elNumber,
            elExpiry: this.elExpiry,
            elCvc: this.elCvc
        }

        const result = await StripeConection(data, pay_target, this.stripe);

        if (result.ok) {
            this.orderId = result.paymentIntent;
            this.paymentIntent = result.paymentIntent; 
            this.productId = result.productId;
            this.cykadasKey = result.cykadasKey;
            this.receiptUrl = result.receiptUrl;
            this.paymentError = null;
        } else {
            this.paymentError = result.error || true;
        }

      this.loading = false;
        }
  }
}
</script>

