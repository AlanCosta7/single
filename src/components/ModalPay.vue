<template>
  <div>
    <q-form
      @submit="onSubmitDados"
      class=" full-width"
    >
    <q-stepper
        v-model="step"
        ref="stepper"
        color="primary"
        animated
      >
        <q-step
          :name="1"
          :title="t('dadosPessoais')"
          icon="settings"
          :done="step > 1"
        >

      <div class="col-sm-5 col-xs-10 q-gutter-sm">
        <div class="text-bold q-mb-md q-pa-xs text-center text-white bg-secondary rounded-borders">
          {{ t('informacoes_comprador') }}
        </div>
        <div>
          <q-input
            outlined
            dense
            v-model="mUser.displayName"
            type="text"
            :label="t('nome_completo')"
          />
        </div>
        <div>
          <q-input
            outlined
            dense
            v-model="mUser.email"
            type="email"
            label="E-mail"
          />
        </div>
        <div>
          <q-input
            outlined
            mask="+55 (##) #####-####"
            dense
            v-model="mUser.phoneNumber"
            type="text"
            :label="t('tel')"
          />
        </div>
        <div>
          <q-input
            outlined
            mask="###########"
            dense
            v-model="mUser.cpf"
            type="text"
            :label="t('cpf')"
          />
        </div>


        <div class="text-bold q-my-md q-pa-xs text-center text-white bg-secondary rounded-borders">
          {{ t('endereco_entrega') }}
        </div>

        <div>
          <q-input
            outlined
            mask="#####-###"
            dense
            v-model="mUser.cep"
            type="text"
            :label="t('cep')"
          />
        </div>
        <div>
          <q-input
            outlined
            dense
            v-model="mUser.rua"
            type="text"
            :label="t('rua')"
          />
        </div>
        <div>
          <q-input
            outlined
            dense
            v-model="mUser.numero"
            type="text"
            :label="t('numero')"
          />
        </div>
        <div>
          <q-input
            outlined
            dense
            v-model="mUser.complemento"
            type="text"
            :label="t('complemento')"
          />
        </div>
        <div>
          <q-input
            outlined
            dense
            v-model="mUser.bairro"
            type="text"
            :label="t('bairro')"
          />
        </div>
        <div>
          <q-input
            outlined
            dense
            v-model="mUser.cidade"
            type="text"
            :label="t('cidade')"
          />
        </div>
        <div>
          <q-input
            outlined
            dense
            v-model="mUser.uf"
            type="text"
            :label="t('uf')"
          />
        </div>
      </div>
      </q-step>

      <q-step
          :name="2"
          :title="t('pagamento')"
          icon="settings"
          :done="step > 2"
      >


      <div v-if="getLang == 'pt-BR'">
          <div class="q-pa-md">
            <q-btn-toggle
              v-model="tab"
              toggle-color="secondary"
              :options="[
                {label: t('card'), value: 'card'},
                {label: 'Pix', value: 'pix'},
              ]"
            />
          </div>
        </div>

      <div class="col-sm-5 col-xs-10 q-gutter-sm" v-if="tab == 'card'">

        <div class="row items-center" >
          <div class="col-12 text-bold q-mb-md q-pa-xs text-center text-white bg-secondary rounded-borders">
            {{ t('dadosPagamento') }}
          </div>

          <img
            v-if="cardThumbnail === 'Mastercard'"
            width="28px"
            src="../assets/master.png"
            class="col-1"
            alt="imagem do cartão"
          />
          <img
            v-if="cardThumbnail === 'Visa'"
            width="28px"
            src="../assets/visa.png"
            class="col-1"
            alt="imagem do cartão"
          />
          <img
            v-if="cardThumbnail === 'American Express'"
            width="28px"
            src="../assets/american.png"
            class="col-1"
            alt="imagem do cartão"
          />

          <q-input
            class="col-10 q-ml-md"
            type="text"
            bg-color="white"
            mask="#### #### #### ####"
            outlined
            dense
            name="cardNumber"
            @input="formatCartao(cardNumber)"
            v-model="cardNumber"
            :placeholder="t('numero_cartao')"
          />
        </div>

        <div class="row q-my-sm items-start">
          <q-input
            outlined
            dense
            class="col-3"
            bg-color="white"
            type="text"
            name="cardExpirationMonth"
            v-model="cardExpirationMonth"
            mask="##"
            :placeholder="t('mes')"
          />
          <q-input
            outlined
            dense
            class="col-3"
            bg-color="white"
            type="text"
            name="cardExpirationYear"
            v-model="cardExpirationYear"
            mask="####"
            :placeholder="t('ano')"
          />
          <q-space class="col-1" />
          <q-input
            outlined
            dense
            class="col-3"
            bg-color="white"
            type="text"
            name="securityCode"
            mask="###"
            v-model="securityCode"
            placeholder="CCV"
          />
        </div>
              <q-select
                v-model="installments"
                :disable="!cardNumber || cardNumber.length != 19"
                bg-color="white"
                dense
                :options="
                  setInstallments()
                "
                :label="t('parcelas')"
                outlined
              />

              <q-btn
                color="positive"
                :disable="
                  isdadosPagamentos ||
                  impedeCompra
                "
                :loading="loading"
                class="full-width buttonPagar q-my-md"
                type="submit"
                >{{t('finalizarCompra')}}</q-btn
              >

      </div>

      <div class="col-sm-5 col-xs-10 q-gutter-sm" v-else>
        <div class="row items-center" >
          <div class="col-12 text-bold q-mb-md q-pa-xs text-center text-white bg-secondary rounded-borders">
            {{ t('dadosPagamento') }}
          </div>
          <div class="col-12">
            <q-img
              :src="qrcode"
              :loading="loading"
              width="300px"
              :ratio="1"
              spinner-color="primary"
              spinner-size="82px"
            >
            <template v-slot:error>
              <div class="absolute-full flex flex-center bg-negative text-white">
                aguardando o QR-code...
              </div>
            </template>
            </q-img>
          </div>

          <div v-if="!qrcodeCC" class="col-12">
            <q-btn
                color="positive"
                :disable="isdadosClientes"
                :loading="loading"
                class="full-width buttonPagar q-my-md"
                type="submit"
                >Carregar QR-Code</q-btn
              >
          </div>
          <div v-else class="col-12">
            <q-btn color="positive" icon="content_copy" label="Código de pagamento" @click="onCopy(qrcodeCC)" />
          </div>
        </div>
      </div>
      <q-card class="q-my-sm bg-primary" >
        <q-card-section>
          <div class="row items-center justify-around q-gutter-sm">
            <div class="col-sm col-xs-12">
              <div class="col-12 text-white" v-if="installments && tab == 'card'">{{ t('parcelas') }}:
              <div class="text-h6 text-white">{{
                installments.label
              }}</div></div>
            </div>
            <div class="col-sm col-xs-12">
              <div class="col-12 text-white" v-if="valorParcela && tab == 'card'">{{ t('valorParcelas') }}:
              <div class="text-h6 text-white"
                >R$ {{ valorParcela }}</div
              ></div>
            </div>

            <div v-if="valorTotal">
              <div class="col-12 text-white">{{ t('valorTotal') }}:</div>
              <span class="text-h6 text-white"
                >R$ {{ valorTotal }}</span
              >
            </div>
          </div>
        </q-card-section>
      </q-card>
      </q-step>
      <template v-slot:navigation>
        <q-stepper-navigation>
          <q-btn @click="nextStep()" color="primary" :label="step === 2 ? 'Finish' : 'Continue'" />
          <q-btn v-if="step > 1" flat color="primary" @click="previousStep()" label="Back" class="q-ml-sm" />
        </q-stepper-navigation>
      </template>
      </q-stepper>
    </q-form>

  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from "vue";
import { useGlobalStore } from '../stores/globalStore'
import { useRouter } from 'vue-router'
import {useI18n} from 'vue-i18n'

const global = useGlobalStore()
let getLang = computed(() => global.getLang)
let props = defineProps(['valor', 'valorPix'])

const ENVIRONMENT = process.env.ENVIRONMENT || 'sandbox'

const MERCADO_PAGO_PUBLIC_KEY = computed(() => {
  return ENVIRONMENT === 'prod' ? process.env.MERCADO_PAGO_PUBLIC_KEY : process.env.MERCADO_PAGO_PUBLIC_KEY_TESTE
})

const mp = new MercadoPago(MERCADO_PAGO_PUBLIC_KEY.value);
const router = useRouter()


let carrinho = computed(() => global.carrinho)
let step = ref(1)
let tab = ref('card')

let valor_convertido = computed(() => tab.value == 'card'?props.valor:props.valorPix)
console.log('valor_convertido', valor_convertido.value)

let qrcode = ref('./')
let qrcodeCC = ref(null)
let cardNumber = ref(null)
let impedeCompra = ref(false)
let payer_costs = ref([])
let installments = ref({ label: '1x s/ juros', value: '1'})
let identificationNumber = ref(null)
let cardExpirationMonth = ref(null)
let cardExpirationYear = ref(null)
let securityCode = ref(null)
let identificationTypeOptions = ref(null)
let paymentMethodId = ref(null)
let issuerId = ref(null)
let cardThumbnail = ref(null)
let loading = ref(false)
let cardholderName = ref(null)
let cardholderEmail = ref(null)
let identificationType = ref(null)

const {t} = useI18n()
const payerCostsList = computed(() => Array.isArray(payer_costs.value) ? payer_costs.value : [])

let mUser = ref({
  displayName: '',
  email: '',
  phoneNumber: '',
  cep: '',
  rua: '',
  numero: '',
  complemento: '',
  bairro: '',
  cidade: '',
  uf: '',
  cpf: '',
})

// let mUser = ref({
//   displayName: 'APRO',
//   email: 'cardappiodigital@gmail.com',
//   phoneNumber: '21973421616',
//   cep: '25240010',
//   rua: 'C',
//   numero: '76',
//   complemento: 'casa',
//   bairro: 'Santa Cruz da Serra',
//   cidade: 'Duque de Caxias',
//   uf: 'Rj',
//   cpf: '12345678909',
// })

const valorParcela = computed(() => {
    const selectedInstallments = parseInt(installments.value?.value) || 1
    const selectedPayerCost = payerCostsList.value.find(
      (v) => v.installments === selectedInstallments
    )

    if (selectedPayerCost?.installment_amount) {
      return Number(selectedPayerCost.installment_amount).toFixed(2);
    }

    let installment_rate, valorTotal, val;

    if (payerCostsList.value.length) {
      installment_rate = payerCostsList.value ? payerCostsList.value.filter(
        (v) => v.installments === selectedInstallments
      ):[]

      val = (parseFloat(installment_rate[0].installment_rate) / 100) * parseFloat(valor_convertido.value);
      console.log('installment_rate', installment_rate)
      console.log('val', val)

      valorTotal = (val + parseFloat(valor_convertido.value)) / parseInt(installments.value?.value)
      console.log('valorTotal', valorTotal)
    }

    let valorItem = parseFloat(valorTotal) || parseFloat(valor_convertido.value);
    console.log('valorItem', valorItem)

    return valorItem.toFixed(2);

})

watch(cardNumber, async (newDoc, oldDoc) => {
  if (newDoc) {
    updateCardInfo()
  }
})

watch(valorParcela, async (newDoc, oldDoc) => {
  if (newDoc) {

    let installment_rate = payerCostsList.value ? payerCostsList.value.filter(
      (v) => v.installments === parseInt(installments.value?.value)
    ):[]
    if (installment_rate && installment_rate[0]?.installment_rate) {
      if (installment_rate[0]?.installment_rate > parseFloat(valor_convertido.value)) {
        impedeCompra.value = true;
        alert("Valor da parcela é muito baixa");
      } else {
        impedeCompra.value = false;
      }
    } else {
      impedeCompra.value = false;
    }

  }
})

const isdadosClientes = computed(() => {
    if (
      !mUser.value.displayName ||
      !mUser.value.email ||
      !mUser.value.cpf ||
      !mUser.value.phoneNumber ||
      !mUser.value.cep ||
      !mUser.value.rua ||
      !mUser.value.numero ||
      !mUser.value.bairro ||
      !mUser.value.cidade ||
      !mUser.value.uf

    ) {
      return true;
    } else {
      return false;
    }

})

const isdadosPagamentos = computed(() => {
    if (
      !cardNumber.value ||
      !mUser.value.displayName ||
      !mUser.value.email ||
      !cardExpirationMonth.value ||
      !cardExpirationYear.value ||
      !securityCode.value ||
      !mUser.value.cpf
    ) {
      return true;
    } else {
      return false;
    }

})

const valorTotal = computed(() => {
  const selectedInstallments = parseInt(installments.value?.value) || 1
  const parcela = Number(valorParcela.value || 0)
  const totalByInstallments = parcela * selectedInstallments
  return Number(totalByInstallments || valor_convertido.value || 0).toFixed(2);
})

function onCopy(item) {
  navigator.clipboard.writeText(item)
    .then(() => {
      let val = {
        type: "positive",
        message: "Link copiado para a área de transferência!",
      }
      global.handleCallback(val)
    })
    .catch(err => {
        console.error("Erro ao copiar o link: ", err);
    });
}

async function setPayCartao() {

  loading.value = true;

  paymentMethodId.value = tab.value=='pix'?'pix':null

  if (!issuerId.value || !paymentMethodId.value) {
    await updateCardInfo();
  }

  let cardToken

  if (tab.value == 'card') {

    cardToken = await mp.createCardToken({
      cardNumber: cardNumber.value.replace(/\s+/g, ''),
      cardholderName: cardholderName.value,
      cardExpirationMonth: cardExpirationMonth.value,
      cardExpirationYear: cardExpirationYear.value,
      securityCode: securityCode.value,
      identificationType: identificationType.value,
      identificationNumber: identificationNumber.value,
    });
  }

  const data = {
    token: cardToken?.id,
    issuer_id: issuerId.value,
    payment_method_id: paymentMethodId.value,
    transaction_amount: valorTotal.value,
    installments: installments.value?.value,
    email: cardholderEmail.value.trim(),
    payer_costs: payer_costs.value,
    cardholderName: cardholderName.value,
    carrinho: carrinho.value,
    payer: {
      email: cardholderEmail.value.trim(),
      identification: {
        type: identificationType.value,
        number: identificationNumber.value,
      },
    },
    user: mUser.value,
  };

  console.log('data', data)

  let result = await global.sendHttpCall({
    functions: 'createPaymentIntent',
    data: data
  })

  console.log("createPaymentIntent result", result);

  if(result.Error) {

    let val = {
      type: "negative",
      message: "Error completing payment",
    }

    global.handleCallback(val)

  } else {


    if (tab.value == 'pix') {
      qrcode.value = 'data:image/png;base64,'+result?.Result.point_of_interaction?.transaction_data.qr_code_base64
      qrcodeCC.value = result?.Result.point_of_interaction?.transaction_data.qr_code

      console.log('qrcode:', 'data:image/png;base64,'+result?.Result.point_of_interaction?.transaction_data.qr_code_base64)
      console.log('qrcodeCC:', result?.Result.point_of_interaction?.transaction_data.qr_code)

    } else {
      let val = {
        type: "positive",
        message: "Appointment completed successfully",
      }
      global.handleCallback(val)
      global.setDialogPay(false)
      router.push({name: 'index'})
      global.clearCarrinho()
    }

  }

  loading.value = false;

}

async function updateCardInfo() {

  if (!cardNumber.value?.length || cardNumber.value?.length < 6) {
    return;
  }

  // Select paymentMethodId
  let car = cardNumber.value.replace(" ", "")
  const bin = car.substring(0, 6);

  const _paymentMethods = await mp.getPaymentMethods({ bin });

  console.log('_paymentMethods', _paymentMethods)

  const _paymentMethodId = _paymentMethods?.results?.[0]?.id;
  paymentMethodId.value = _paymentMethodId;
  payer_costs.value = _paymentMethods?.results?.[0]?.payer_costs || [];
  // Select issuerId
  issuerId.value = _paymentMethods?.results?.[0]?.issuer?.id;

  console.log('issuers', issuerId.value)

  var name = _paymentMethods?.results?.[0]?.name;

  if (name === "Mastercard") {
    cardThumbnail.value = "Mastercard";
  } else if (name === "Visa") {
    cardThumbnail.value = "Visa";
  } else if (name === "American Express") {
    cardThumbnail.value = "American Express";
  }
  // cardThumbnail.value = issuers?.[0]?.secure_thumbnail
}

async function onSubmitDados(e) {

  cardholderName.value = mUser.value.displayName;
  cardholderEmail.value = mUser.value.email.trim();
  identificationType.value = "CPF";
  identificationNumber.value = mUser.value.cpf;

  e.preventDefault();
  setPayCartao()

}

async function getIdentificationTypes() {
  const identificationTypes = await mp.getIdentificationTypes();
  console.log('identificationTypes', identificationTypes)
  identificationTypeOptions.value = identificationTypes?.map(
    (item) => item.id
  );
}


function setInstallments() {
  let val = [];
  let value = 12;

  if (value) {
    for (let i = 0; i < value; i++) {
      let element = i + 1;
      let label = i + 1 == 1 ? `${i + 1}x s/ juros` : `${i + 1}x c/ juros`;
      let a = {
        label: label,
        value: element,
      };
      val.push(a);
    }
  }

  return val;
}


function formatCartao(item) {
  cardNumber.value = item.replace(/( )+/g, " ");
}

function nextStep() {
  console.log('step', step.value)

  if(step.value < 2) {
    step.value = step.value+1
  } else {
    global.setDialogPay(false)
    router.push({name: 'index'})
    global.clearCarrinho()
  }
}

function previousStep() {
  step.value = step.value-1
}

onMounted(async () => {
  getIdentificationTypes();
})
</script>
