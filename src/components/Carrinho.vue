<template>
  <q-dialog v-model="dialogPay" :maximized="mobile" >
    <q-card style="max-width: 600px; width: 100vw;">
      <q-toolbar class="bg-primary text-white">
        <q-toolbar-title class="row items-center q-gutter-md">
          <q-icon name="shopping_cart" />
          <div>{{ t("carrinho") }}</div>
        </q-toolbar-title>
        <q-btn flat round dense icon="close" @click="fechar()" />
      </q-toolbar>
          <q-card-section>
            <q-list bordered v-for="(item, i) in carrinho" :key="i">
              <q-item class="row items-center">
                <q-item-section avatar>
                  <q-img
                    :src="item.img"
                    width="50px"
                    :ratio="1"
                    spinner-color="primary"
                    spinner-size="82px"
                  />
                </q-item-section>
                <div class="column col">

                  <div class="row items-center q-pa-sm text-bold">
                    <q-item-section class="col-1">{{ item.amount }}</q-item-section>
                    <q-item-section class="col">{{ item.title }}</q-item-section>
                  </div>
                  <div class="text-caption">
                    <q-item-section>{{ item.description }}</q-item-section>
                    <q-item-section v-if="getLang === 'pt-BR'" class="text-bold">R${{ item.valor_br }}</q-item-section>
                    <q-item-section v-else class="text-bold">${{ item.valor }}</q-item-section>
                  </div>
                </div>
                <q-item-section class="col-1">
                  <q-btn color="negative" size="sm" flat icon="delete_outline" @click="onRemove(i)" />
                </q-item-section>
              </q-item>
            </q-list>
            <div v-if="!carrinho.length">
              <h5>{{ t('empty') }}</h5>
            </div>
          </q-card-section>
          <q-card-section>
            <div class="text-h6">
              <div v-if="getLang == 'pt-BR'" class="column items-start q-mb-md full-width">
                <div>
                  <b>{{ t('valorTotal') }} {{ t('card') }}:</b> R${{ getValorTotal }}
                </div>
                <div v-if="getValorTotalPix">
                  <b>{{ t('valorTotal') }} Pix:</b> R${{ getValorTotalPix }}
                </div>
              </div>
              <div v-else>
                <b>{{ t('valorTotal') }}:</b> U${{ getValorTotal }}
              </div>
            </div>
          </q-card-section>


        <q-card-section v-if="carrinho.length">
          <div v-if="getLang == 'en-US'" id='paypal-button-container'></div>
          <div v-else>
            <ModalPay :valor="getValorTotal" :valorPix="getValorTotalPix" />
          </div>
        </q-card-section>


    </q-card>
  </q-dialog>
</template>

<script setup>
import { computed, onMounted, watch, ref } from 'vue'
import { useGlobalStore } from '../stores/globalStore'
import { loadScript } from "@paypal/paypal-js";
import { Loading } from 'quasar'
import { useRouter } from 'vue-router'
import {useI18n} from 'vue-i18n'
import ModalPay from './ModalPay.vue'
let getLang = computed(() => global.getLang)

const {t} = useI18n()
const PAYPAL_CLIENT_ID_PROD = process.env.PAYPAL_CLIENT_ID
const PAYPAL_CLIENT_ID_SANDBOX = process.env.PAYPAL_CLIENT_ID_TESTE
const ENVIRONMENT = (() => {
  const env = String(process.env.ENVIRONMENT || '').trim().toLowerCase()
  return env === 'sandbox' || env === 'test' ? 'sandbox' : 'prod'
})()

const CLIENT_ID = ENVIRONMENT === 'sandbox'
  ? (PAYPAL_CLIENT_ID_SANDBOX || PAYPAL_CLIENT_ID_PROD)
  : PAYPAL_CLIENT_ID_PROD

const router = useRouter()

const global = useGlobalStore()
let dialogPay = computed(() => global.dialogPay)
let carrinho = computed(() => global.carrinho)
let mobile = computed(() => global.mobile)
let valor_convertido = ref(0)
let valor_convertidoPix = ref(0)

let getValorTotal = computed(() => {

  if(getLang.value == 'en-US') {
    return global.sumValues(carrinho.value, 'valor')
  } else {

    return global.sumValues(carrinho.value, 'valor_br')

  }
})

let getValorTotalPix = computed(() => {
  console.log('carrinho.value:', carrinho.value)
  if(getLang.value == 'en-US') {
   return global.sumValues(carrinho.value, 'valor')
  } else {
    // getvalorConvertido()
   return global.sumValues(carrinho.value, 'valor_pix')
  }
})

watch(() => carrinho.value, async (newDoc) => {
  if(!newDoc.length) {
    fechar()
  }
})

watch(() => dialogPay.value, async (newDoc) => {
  if(newDoc && carrinho.value.length) {
    openPaypal()
  }
})

function fechar() {
  global.setDialogPay(false)
}

function onRemove(i) {
  global.onRemoveCarrinho(i)
}

async function openPaypal() {
  let paypal

  console.log('PayPal environment:', ENVIRONMENT, 'CLIENT_ID', CLIENT_ID)

  if(getLang.value == 'en-US') {

    if (!CLIENT_ID) {
      console.error("PayPal CLIENT_ID is missing");
      global.setDialogPay(false)
      return
    }

    try {
        paypal = await loadScript({
          clientId: CLIENT_ID,
          currency: "USD",
          intent: "capture",
          dataNamespace: ENVIRONMENT === 'sandbox' ? 'paypal_sdk_sandbox' : 'paypal_sdk_prod',
        });

        console.log("PayPal ##1", paypal);

    } catch (error) {

      global.setDialogPay(false)
      console.error("failed to load the PayPal JS SDK script", error);
    }

    if (paypal) {
      try {
          const container = document.getElementById("paypal-button-container")
          if (container) {
            container.innerHTML = ""
          }

          await paypal.Buttons({
            style: {
                layout: 'vertical',
                color:  'blue',
                shape:  'rect',
                label:  'paypal',
            },
            async createOrder() {
              console.log('Creating PayPal order with total:', getValorTotal.value)
              Loading.show()
              return global.sendHttpCall({
                functions: 'ordersPay',
                data: {
                  valor: getValorTotal.value,
                  items: carrinho.value,
                }
              }).then(res => {
                Loading.hide()

                console.log("PayPal ##2", res);

                if (!res?.response?.id) {
                  throw new Error('Invalid order response')
                }
                return res.response.id;
              }).catch((err) => {
                console.log('err:', err)
                Loading.hide()
                throw err
              })
            },
            async onApprove(data) {

              console.log("PayPal ##3", data);

              return await global.sendHttpCall({
                functions: 'capturePay',
                data: {
                  orderID: data.orderID
                }
              }).then(async res => {

                console.log("PayPal ##4", res);

                if(res) {
                  let val = {
                    type: "positive",
                    message: "Appointment completed successfully",
                  }

                  global.handleCallback(val)
                  global.setDialogPay(false)
                  router.push({name: 'index'})
                }
              })
            },
            onError(error) {
              global.setDialogPay(false)
              console.log('error:', error)
            }

          }).render("#paypal-button-container");
      } catch (error) {

        global.setDialogPay(false)
        console.error("failed to render the PayPal Buttons", error);
      }
    }
  }
}

onMounted(async() => {
  if(carrinho.value.length) {
    openPaypal()
  }
})
</script>

<style>

</style>
