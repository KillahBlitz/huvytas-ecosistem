<template>
    <div id="nortonLP">
        <div id="template">
            <img class="logo" src="../../assets/nortonmedia/norton.png" alt="Norton Logo" />
            <div class="box" id="demostration">
                <div class="container">
                    <h1 id="title">Protege tus dispositivos contra fraudes digitales.</h1>
                    <img id="ImageDemo" src="../../assets/nortonmedia/imgdemo.png" alt="Image Demo" />
                </div>
                <div id="price">
                    <h3>Norton 3 dispositivos (6 meses)</h3>
                    <div class="price-container">
                        <div class="old-price">
                            $360.00<span class="iva">+IVA</span>
                        </div>

                        <div class="new-price">
                            <div class="price-line">$299.00<span class="iva">+IVA</span></div>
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
                <form class="p-3" @submit.prevent="InitStripe()">
                    <div class="mb-3 form-wrapper">
                        <input 
                        type="text" 
                        class="form-control input-custom" 
                        id="number_phone"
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
                            <p>Acepto los <a href="../../../public/Terminos-y-Condiciones-Norton.pdf" target="_blank">terminos y condiciones</a></p>
                        </div>
                    </div>
                    <div v-if="paymentError" class="text-danger mt-2">
                        {{ paymentError }}
                    </div>
                   <button 
                    type="submit" 
                    class="btn btn-warning w-100 fw-bold confirm-btn"
                    :disabled="!isFormValid || loading"
                    >
                        {{ loading ? 'Procesando...' : 'confirmar compra' }}
                    </button>
                </form>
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
        font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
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

    #price .price-container {
        display: flex;
        align-items: center;  
        gap: 18px;
        margin-top: 6px;
        }


    #price .old-price {
        position: relative;
        font-size: 1.9rem !important;  
        color: #d32f2f;
        opacity: 0.95;
        font-weight: 700;
        line-height: 1;
    }


    #price .old-price::before,
    #price .old-price::after {
        content: "";
        position: absolute;
        top: 50%;
        left: 0;
        width: 100%;
        height: 3px;
        background: #d32f2f;
    }
    #price .old-price::before { transform: rotate(18deg); }
    #price .old-price::after  { transform: rotate(-18deg); }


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

    @media (max-width: 600px) {
        #price .old-price { font-size: 1.4rem !important; }
        #price .new-price .price-line { font-size: 1.9rem !important; }
        #price .iva { font-size: 0.75rem !important; }
    }     
</style>

<script>
import { loadStripe } from '@stripe/stripe-js';
import { StripeConection, humanMessageFromStripeError } from './nortonlogic.js';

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

      showSuccessModal: false,
      showErrorModal: false
    }
  },
  computed: {
    isFormValid() {
      return (
        this.form.email &&
        this.form.name &&
        this.form.number_phone &&
        this.termsAccepted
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

        const result = await StripeConection(data, pay_target, this.stripe);

        if (!result.ok) {
            this.paymentError = humanMessageFromStripeError(result.error);
        } else {
            this.paymentError = null;
        }
    },
    closeModal() {
      this.showSuccessModal = false;
      this.showErrorModal = false;
    }
  }
}
</script>
