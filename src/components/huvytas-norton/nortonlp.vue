<template>
    <div id="nortonLP">
        <div id="template">
            <img class="logo" src="../../assets/nortonmedia/Nortonlogo.png" alt="Norton Logo" />
            <div class="box" id="demostration">
                <div class="container">
                    <h1 id="title">Protege tus dispositivos contra fraudes digitales.</h1>
                    <img id="ImageDemo" src="../../assets/nortonmedia/imgdemo.png" alt="Image Demo" />
                </div>
                <div id="price" class="container mt-3">
                    <h3 class="text-center mb-2">Norton 3 dispositivos (6 meses)</h3>
                    <div class="row">
                        <div class="col-5 nonoffer-box text-center fw-bold">
                            Precio normal:<br>$360 MXN + IVA
                        </div>
                        <div class="col-5 offer-box text-center fw-bold">
                            🔥Oferta Especial:<br>$299 MXN + IVA
                        </div>
                    </div>
                </div>
            </div>
            <div class="box" id="benefits">
                <h2 class="fs-6 ms-2 mb-1"><b>Beneficios</b></h2>
                <div class="benefits-container">
                    <div class="containerb">
                        <div class="benefit-item d-flex flex-column text-center justify-content-center align-items-center">
                            <div class="circle-glow d-flex justify-content-center align-items-center mx-auto">
                                <div class="circle-flow">
                                    <img src="../../assets/nortonmedia/shield-outline.svg" alt="icono virus" id="icons"/>
                                </div>
                            </div>
                            <div class="text-benefit">
                                <p id="label">Contra virus y malware</p>
                            </div>
                        </div>
                    </div>
                    <div class="containerb">
                        <div class="benefit-item d-flex flex-column text-center justify-content-center align-items-center">
                            <div class="circle-glow d-flex justify-content-center align-items-center mx-auto">
                                <div class="circle-flow">
                                    <img src="../../assets/nortonmedia/lock-outline.svg" alt="icono lock" id="icons" />
                                </div>
                            </div>
                            <div class="text-benefit">
                                <p id="label">Protege tu identidad</p>
                            </div>
                        </div>
                    </div>
                    <div class="containerb">
                        <div class="benefit-item d-flex flex-column text-center justify-content-center align-items-center">
                            <div class="circle-glow d-flex justify-content-center align-items-center mx-auto">
                                <div class="circle-flow">
                                    <img src="../../assets/nortonmedia/monitor-cellphone.svg" alt="icono multiplataforma" id="icons" />
                                </div>
                            </div>
                            <div class="text-benefit">
                                <p id="label">Multiplataforma</p>
                            </div>
                        </div>
                    </div>
                    <div class="containerb">
                        <div class="benefit-item d-flex flex-column text-center justify-content-center align-items-center">
                            <div class="circle-glow d-flex justify-content-center align-items-center mx-auto">
                                <div class="circle-flow">
                                    <img src="../../assets/nortonmedia/magnify.svg" alt="icono apps" id="icons"/>
                                </div>
                            </div>
                            <div class="text-benefit">
                                <p id="label">Analiza Apps y sitios web</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div id='card-element' class="mt-0">
                <div v-if="!orderId">
                     <div v-if="paymentError === true" class="success-blur-container mt-4">
                        <div class="success-blur-card">
                            <img src="../../assets/nortonmedia/icons8-cancel-50.svg" alt="cross out error" class="error-blur-icon"/>
                            <p class="success-blur-note">Hubo un error al realizar la compra, inténtelo más tarde</p>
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
                            minlength="10"
                            maxlength="10" 
                            v-model="form.number_phone" 
                            placeholder="Número de teléfono"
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
                         required/>
                    </div>
                    <div class="mb-3 form-wrapper">
                         <input 
                         type="text" 
                         class="form-control input-custom" 
                         id="name" 
                         v-model="form.name" 
                         placeholder="Nombre del beneficiario" 
                         required/>
                    </div>
                    <div class="mb-3 form-wrapper">
                        <div class="input-group input-custom-group">
                            <span class="input-custom input-group-text card-icon" id="card-addon">
                                <img src="../../assets/nortonmedia/credit-card-outline.svg" width="34" height="22" alt="Tarjeta" />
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
                            <p>Acepto los <a href="/Terminos-y-Condiciones-Norton.pdf" target="_blank">terminos y condiciones</a></p>
                        </div>
                    </div>
                    <div v-if="paymentError && paymentError != true " class="card-error">{{ paymentError }}</div>
                     <button 
                    type="submit" 
                    class="btn btn-warning w-100 fw-bold confirm-btn"
                    :disabled="!isFormValid || loading">  
                        <span v-if="loading" class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                        {{ loading ? 'Procesando...' : 'Confirmar compra' }}
                    </button>
                  </form>
                </div>
                <div v-else class="success-blur-container mt-4">
                     <div class="success-blur-card">
                        <img src="../../assets/nortonmedia/icons8-check.svg" alt="check success" class="success-blur-icon"/>
                        <h3 class="success-blur-title">¡Compra exitosa!</h3>
                        <p class="success-blur-detail">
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

<style scoped>
    input::-webkit-outer-spin-button,
    input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
    }
    #nortonLP {
        font-family: 'Inter', Arial, Helvetica, sans-serif;
        padding: 20px;
        width: 600px;
        margin: 0 auto;
        background-color: #FEFEFE;
    }
    #template {
        max-width: 900px; 
        margin: 0 auto;
        padding: 10px;
        padding: 5px;
        background-color: #f7f6f4;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);
        border-radius: 20px;
    }
    .logo {
        margin-top: 5px;
        width: 100px;
        height: auto;
        display: block;
    }

    #demostration {
        background-color: transparent;
        padding: 5px;
    }
    .container {
        align-items: center;
        text-align: center;
    }
    .container h1 {
        font-size: 2em;
        margin-bottom: 4px;
        font-weight: bold;
    }
    #ImageDemo {
        max-width: 400px;
        width: 100%;
        border-radius: 20px;
    }

    #price {
        margin-top: 10px;
        margin-left: 5px;
    }
    #price h3 {
        font-size: 1.2rem;
        text-justify: justify;
        font-weight: bold;
    }
    #price h4 {
        font-size: 1.5rem;
        text-justify: justify;
        margin-bottom: 2px;
    }
    #price span {
        font-size: 0.9rem;
        text-justify: justify;
    }

    #benefits {
        margin-top: 12px;
    }
    .benefits-container {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: nowrap;
        gap: 10px;
        padding: 5px;
        overflow-x: auto; 
    }
    .containerb {
        flex: 1 1 auto;
        text-align: center;
        align-items: center;
        margin-top: 5px;
        margin-left: 2px;
        margin-right: 2px;
    }
    .benefit-item {
        flex: 1 1 auto;
        text-align: center;
        min-width: 80px; 
    }
    .circle-flow {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        background:  #f7f6f4;
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .circle-glow {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: linear-gradient(45deg, #FEFEFE 0%, #f7f6f4 50%, #FEFEFE 100%);
        box-shadow: 0 0 0 1px #FEFEFE inset;
        box-shadow: 
            0 0 12px rgba(255, 221, 0, 0.4),
            0 0 20px rgba(255, 221, 0, 0.3),
            0 0 35px rgba(255, 221, 0, 0.2);
        margin: 0 auto 10px;
        display: flex;
        justify-content: center;
        align-items: center;
    }
    #icons {
        width: 2rem;
        height: 2rem;
    }
    .text-benefit {
        height: 40px;
        display: flex;
        align-items: center;
        font-size: 10px;
    }
    .text-benefit p {
        margin: 0;
        font-weight: bold;
    }
    .form-wrapper {
        background: #FEFEFE;
        border-radius: 20px;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        margin-bottom: 15px;
    }
    .input-custom {
        border-radius: 20px;
        padding: 12px 15px;
        border: 1px solid #eee;
        background: #FEFEFE;
        font-size: 0.95rem;
    }
    .input-custom-group.is-focused,
    .input-flow.is-focused {
    border: 1px solid #ffdd00;
    box-shadow: 0 0 6px rgba(255, 221, 0, 0.5);
    border-radius: 20px;
    }
    .input-custom:focus {
        border: 1px solid #ffdd00;
        box-shadow: 0 0 6px rgba(255, 221, 0, 0.5);
        outline: none;
    }
    .input-custom-group {
        border-radius: 20px;
        border: 1px solid #eee;
        background: #fff;
        overflow: hidden;
    }
    .input-flow {
        background: #FEFEFE;
        border-radius: 20px;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    }

    .confirm-btn {
        border-radius: 25px;
        padding: 12px;
        font-size: 1rem;
        background: #ffeb3b;
        border: none;
        box-shadow: 0 3px 8px rgba(0, 0, 0, 0.15);
    }
    .confirm-btn:hover {
        background: #fdd835;
    }
    @media (max-width: 600px) {
        #nortonLP {
            width: 100%;
            margin: 0;
        }
        .container h1 {
            font-size: 1.4em;
        }
        #ImageDemo {
            width: 85%;
        }
        .benefits-container {
            gap: 5px;
        }
        .benefit-item {
            min-width: 70px;
        }
    }

    .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.6);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 2000;
    }

    .modal-content {
        background: #f7f6f4;
        border-radius: 20px;
        padding: 30px 20px;
        max-width: 400px;
        width: 90%;
        text-align: center;
        box-shadow: 0 8px 25px rgba(0,0,0,0.25);
        animation: fadeIn 0.3s ease-in-out;
    }


    .icon-check {
        font-size: 4rem;
        color: #28a745; 
        margin-bottom: 15px;
    }

    @keyframes fadeIn {
        from { opacity: 0; transform: scale(0.8); }
        to { opacity: 1; transform: scale(1); }
    }

    .nonoffer-box {
        background: transparent;   
        color: #000;
        padding: 8px;
        border: none;
        text-align: center !important;
    }

    .offer-box {
        margin-left: 20px;
        background: #ffeb3b;   
        color: #000;
        padding: 8px;
        border-radius: 10px;   
        text-align: center !important;
        box-shadow: 0 2px 6px rgba(0,0,0,0.15);
    }

    #price .price-container {
        display: flex;
        align-items: center;  
        gap: 18px;
        margin-top: 6px;
        }

    #price .new-price {
        display: flex;
        flex-direction: column;
        align-items: center;   
        justify-content: center;
        margin-left: 6px;
        min-width: 0;
    }

    #price .new-price .price-line {
        font-size: 2.6rem !important; 
        font-weight: 800;
        line-height: 1;
        white-space: nowrap;
    }

    #price .iva {
        font-size: 0.85rem !important;
        margin-left: 6px;
        vertical-align: baseline;
        color: #555;
    }

    .success-blur-container {
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 350px;
        margin-bottom: 2rem;
        padding: 0 10px;
    }
    .success-blur-card {
        background: rgba(255,255,255,0.85);
        border-radius: 28px;
        box-shadow: 0 8px 32px 0 rgba(31,38,135,0.18), 0 1.5px 8px 0 rgba(100,100,100,0.10);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        padding: 36px 24px 24px 24px;
        max-width: 420px;
        width: 100%;
        text-align: center;
        margin: 0 auto;
        border: 1.5px solid rgba(200,200,200,0.18);
    }
    .success-blur-icon {
        width: 90px;
        height: 90px;
        margin-bottom: 18px;
        filter: drop-shadow(0 0 0.5rem xz#1e3a1b) drop-shadow(0 0 1.5rem #dfdfdf55) drop-shadow(0 2px 8px rgba(32, 255, 117, 0.322));
    }

    .error-blur-icon {
        width: 90px;
        height: 90px;
        margin-bottom: 18px;
        filter: drop-shadow(0 0 0.5rem xz#be1e1e) drop-shadow(0 0 1.5rem #dfdfdf55) drop-shadow(0 2px 8px rgb(255, 1, 1));
    }

    .success-blur-title {
        font-size: 2.1rem;
        font-weight: 700;
        margin-bottom: 12px;
        color: #4BB543;
    }

    .success-note {
        font-size: 1.08Srem;
        font-weight: 700;
        margin-bottom: 12px;
        color: #4BB543;
    }
    .success-blur-detail {
        font-size: 1.08rem;
        margin-bottom: 10px;
    }
    .success-blur-link {
        color: #007bff;
        text-decoration: underline;
    }
    .success-blur-link:hover {
        color: #0056b3;
    }
    .success-blur-note {
        font-size: 0.97rem;
        color: #888;
        margin-top: 6px;
    }
    .success-blur-contact {
        font-size: 0.98rem;
        color: #222;
        margin-top: 10px;
    }

    .card-error {
        color: #f52900;
        margin-bottom: 12px;
        font-size: 1rem;
        text-align: center;
    }
    @media (max-width: 600px) {
        .nonoffer-box { font-size: 12px !important; }
        .offer-box { font-size: 12px !important; }
        .success-blur-card {
            padding: 18px 6px 18px 6px;
            max-width: 98vw;
        }
        .success-blur-title {
            font-size: 1.3rem;
        }
        .success-blur-detail {
            font-size: 0.98rem;
        }
        #price .old-price { font-size: 1.4rem !important; }
        #price .new-price .price-line { font-size: 1.9rem !important; }
        #price .iva { font-size: 0.75rem !important; }
    }
</style>

<script>
import { loadStripe } from '@stripe/stripe-js';
import { StripeConection} from './nortonlogic.js';

export default {
  name: 'NortonLP',
  data() {
    return {
        form: {
            email: '',
            name: '',
            number_phone: '',
        },
        termsAccepted: false,
        loading: false,
        orderId: null,
        stripe: null,
        elements: null,
        elNumber: null,
        elExpiry: null,
        elCvc: null,

        paymentError: null,

        paymentIntent: null,
        receiptUrl: null,    
        productId:  null, 
        cykadasKey: null, 

        showSuccessModal: false,
        showErrorModal: false
    }
  },
    computed: {
        phoneError() {
            return this.form.number_phone && !/^\d{10}$/.test(this.form.number_phone);
        },
        isFormValid() {
            return (
                this.form.email &&
                this.form.name &&
                this.form.number_phone &&
                this.termsAccepted &&
                !this.phoneError
            )
        }
    },
  async mounted() {
    const stripeKey = import.meta.env.VITE_PK_KEY_STRIPE;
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
            const value = e.target.value.replace(/\D/g, "");
            value = value.slice(0, 10);
            e.target.value = value;
            this.form.number_phone = value;
    },
        async InitStripe() {
        if (!this.isFormValid) {
            return;
        }

        this.loading = true;

        const data = {
            name: this.form.name,
            email: this.form.email,
            phone: this.form.number_phone,
            amount: 3299,
            currency: 'mxn',
        }
        const pay_target = {
            type: 'card',
            card: this.elNumber,
            elExpiry: this.elExpiry,
            elCvc: this.elCvc
        }

        try {
            const result = await StripeConection(data, pay_target, this.stripe);

            if (!result.ok) {  
                this.paymentError = result.error
                this.loading = false;
                return;
            }

            this.paymentError = null;
            this.orderId = true;
            this.paymentIntent = result.data.paymentIntent;
            this.productId = result.data.productId;
            this.cykadasKey = result.data.cykadasKey;
            this.receiptUrl = result.data.receiptUrl;
        } catch (e) {
            this.paymentError = true;
             this.orderId = null;
            this.loading = false;
        }
    },
    closeModal() {
      this.showSuccessModal = false;
      this.showErrorModal = false;
    }
  }
}
</script>