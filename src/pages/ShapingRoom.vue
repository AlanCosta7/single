<template>
  <section class="relative-position row justify-center fit">
    <q-img
        src="https://firebasestorage.googleapis.com/v0/b/quality-upholstery.appspot.com/o/single%2Fshaping_room%2FPrancheta%202_1600x1600.webp?alt=media&token=22ce7afb-182f-4eba-95d6-89caf0850190"
        style="margin-top: -80px"
        width="100vw"
        height="400px"
        spinner-color="primary"
        spinner-size="82px"
      >
      <div class="absolute-full justify-center row q-pa-xl" >
        <div class="col-12 flex flex-center">
          <h1 class="text-center text-weight-bolder text-uppercase q-pt-xl">Shaping Room</h1>
        </div>
      </div>
    </q-img>
    <div class="col-10" style="max-width: 900px;">
      <div>
        <h2 class="text-center text-bold">{{ t('titleShaping') }}</h2>
        <div>{{ t('text') }}</div>
      </div>
      <div>
        <div class="text-bold q-pt-lg">Board shape/style</div>
        <div class="row items-center">
          <div v-for="(item, i) in boardShapeStyle" :key="i" class="column q-ma-md items-center justify-center" >
              <q-radio v-model="selectBoard[0]" color="secondary" :val="item" :label="item.label" />
              <div>
                <q-img
                  :src="item.img"
                  width="100px"
                  spinner-color="primary"
                  spinner-size="82px"
                />
              </div>
          </div>
        </div>
      </div>

      <div>
        <div class="text-bold q-pt-lg">Board size</div>
        <div class="row items-center full-width q-gutter-md q-mt-md">
          <q-btn :color="item==selectBoard[1]?'secondary':'white'" :text-color="item==selectBoard[1]?'white':'black'" v-for="(item, i) in boardSize" :key="i" round :label="item" @click="onSelect(item, 1)" />
        </div>
      </div>

      <div>
        <div class="text-bold q-pt-lg">Rails configuration</div>
        <div class="row items-center">
          <div v-for="(item, i) in railsConfiguration" :key="i" class="column q-ma-md items-center justify-center" >
              <q-radio v-model="selectBoard[2]" color="secondary" :val="item" :label="item.label" />
              <div>
                <q-img
                  :src="item.img"
                  width="100px"
                  spinner-color="primary"
                  spinner-size="82px"
                />
              </div>
          </div>
        </div>
      </div>

      <div>
        <div class="text-bold q-pt-lg">Tail models</div>
        <div class="row items-center">
          <div v-for="(item, i) in tailModels" :key="i" class="column q-ma-md items-center justify-center" >
              <q-radio v-model="selectBoard[3]" color="secondary" :val="item" :label="item.label" />
              <div>
                <q-img
                  :src="item.img"
                  width="100px"
                  spinner-color="primary"
                  spinner-size="82px"
                />
              </div>
          </div>
        </div>
      </div>

      <div>
        <div class="text-bold q-pt-lg">Stringer</div>
        <div class="row items-center">
          <div v-for="(item, i) in stringer" :key="i" class="column q-ma-md items-center justify-center" >
              <q-radio v-model="selectBoard[4]" color="secondary" :val="item" :label="item.label" />
              <div>
                <q-img
                  :src="item.img"
                  width="100px"
                  spinner-color="primary"
                  spinner-size="82px"
                />
              </div>
          </div>
        </div>
      </div>

      <div>
        <div class="text-bold q-pt-lg">Mesh</div>
        <div class="row items-center">
          <div v-for="(item, i) in bottomMesh" :key="i" class="column q-ma-md items-center justify-center" >
              <q-radio v-model="selectBoard[5]" color="secondary" :val="item" :label="item.label" />
              <div>
                <q-img
                  :src="item.img"
                  width="100px"
                  spinner-color="primary"
                  spinner-size="82px"
                />
              </div>
          </div>
        </div>
      </div>

      <div>
        <div class="text-bold q-pt-lg">Channels</div>
        <div class="row items-center">
          <div v-for="(item, i) in channels" :key="i" class="column q-ma-md items-center justify-center" >
              <q-radio v-model="selectBoard[6]" color="secondary" :val="item" :label="item.label" />
              <div>
                <q-img
                  :src="item.img"
                  width="100px"
                  spinner-color="primary"
                  spinner-size="82px"
                />
              </div>
          </div>
        </div>
      </div>

      <div>
        <div class="text-bold q-pt-lg">Deck contours</div>
        <div class="row items-center">
          <div v-for="(item, i) in deckContours" :key="i" class="column q-ma-md items-center justify-center" >
              <q-radio v-model="selectBoard[7]" color="secondary" :val="item" :label="item.label" />
              <div>
                <q-img
                  :src="item.img"
                  width="100px"
                  spinner-color="primary"
                  spinner-size="82px"
                />
              </div>
          </div>
        </div>
      </div>

      <div class="text-bold q-pt-lg">Color Deck</div>
      <div class="row items-center">
        <div v-for="(item, i) in colors" :key="i" style="width: 150px; height: 50px;" class=" q-ma-md row items-center" >
            <q-radio v-model="selectBoard[8]" color="secondary" :val="item" />
            <div style="width: 50px; height: 50px;" :class="`bg-${item.bg1}`" class="col-6 rounded-borders shadow-1" ></div>
        </div>
      </div>


      <div class="text-bold q-pt-lg">Color Bottom</div>
      <div class="row items-center">
        <div v-for="(item, i) in colorsBottom" :key="i" style="width: 150px; height: 50px;" class=" q-ma-md row items-center" >
            <q-radio v-model="selectBoard[9]" color="secondary" :val="item" />
            <div style="width: 50px; height: 50px;" :class="`bg-${item.bg1}`" class="col-6 rounded-borders shadow-1" ></div>
        </div>
      </div>


      <div class="text-bold q-pt-lg">Color Rails</div>
      <div class="row items-center">
        <div v-for="(item, i) in colorsRails" :key="i" style="width: 150px; height: 50px;" class=" q-ma-md row items-center" >
            <q-radio v-model="selectBoard[10]" color="secondary" :val="item" />
            <div style="width: 50px; height: 50px;" :class="`bg-${item.bg1}`" class="col-6 rounded-borders shadow-1" ></div>
        </div>
      </div>

      <div class="q-my-md">
        <q-input v-model="name" outlined type="text" :label="t('name')" />
      </div>

      <div>
        <q-input v-model="email" outlined type="email" label="Email" />
      </div>

      <div class="q-my-xl">
        <q-btn color="secondary" :disable="!validarDados" rounded :label="t('requestQuote')" @click="onOrcamento()" />
      </div>
    </div>

  </section>
</template>

<script setup>
import { ref, computed } from "vue";
import { useGlobalStore } from '../stores/globalStore'
import {useI18n} from 'vue-i18n'

const {t} = useI18n()
const global = useGlobalStore()

import prone from "../assets/prone.svg";
import dropknee from "../assets/dropknee.svg";

import rails5050 from "../assets/rails5050.svg";
import rails5545 from "../assets/rails5545.svg";
import rails6040 from "../assets/rails6040.svg";

import clipped_crescent from "../assets/clipped_crescent.svg";
import full_crescent from "../assets/full_crescent.svg";
import bat_tail from "../assets/bat_tail.svg";
import clipped_bat_tail from "../assets/clipped_bat_tail.svg";
import flat_bat_tail from "../assets/flat_bat_tail.svg";

import stringer_none from "../assets/stringer_none.svg";
import stringer_single from "../assets/stringer_single.svg";
import stringer_double from "../assets/stringer_double.svg";

let selectBoard = ref([])
let name = ref(null)
let email = ref(null)

let validarDados = computed(() => {
  return selectBoard.value.length == 9 && name.value && email.value
})

let boardShapeStyle = ref([
  {
    label: 'Prone',
    img: prone
  },
  {
    label: 'Dropknee',
    img: dropknee
  },
])

let boardSize = ref(['40', '41', '41,5', '42'])

let railsConfiguration = ref([
  {
    label: '50/50',
    img: rails5050
  },
  {
    label: '55/45',
    img: rails5545
  },
  {
    label: '60/40',
    img: rails6040
  },
])

let tailModels = ref([
  {
    label: 'Clipped Crescent',
    img: clipped_crescent
  },
  {
    label: 'Full crescent',
    img: full_crescent
  },
  {
    label: 'Bat tail',
    img: bat_tail
  },
  {
    label: 'Clipped bat tail',
    img: clipped_bat_tail
  },
  {
    label: 'Flat bat tail',
    img: flat_bat_tail
  },
])

let stringer = ref([
  {
    label: 'None',
    img: stringer_none
  },
  {
    label: 'Single',
    img: stringer_single
  },
  {
    label: 'Double',
    img: stringer_double
  },
])

let bottomMesh = ref([
  {
    label: 'None',
    img: ''
  },
  {
    label: 'Bottom',
    img: ''
  },
  {
    label: 'Deck',
    img: ''
  },
  {
    label: 'Bottom & Deck',
    img: ''
  },
])

let channels = ref([
  {
    label: 'None',
    img: ''
  },
  {
    label: 'Standard',
    img: ''
  },
  {
    label: 'Gradual',
    img: ''
  },
  {
    label: 'Quad',
    img: ''
  },
  {
    label: 'Custom',
    img: ''
  },
])

let deckContours = ref([
  {
    label: 'None',
  },
  {
    label: 'Full',
  },
  {
    label: 'Hand locks',
  },
])

let colors = ref([
  {
    bg1: 'black'
  },
  {
    bg1: 'blue'
  },
  {
    bg1: 'deep-orange'
  },
  {
    bg1: 'grey'
  },
  {
    bg1: 'white'
  },
])

let colorsBottom = ref([
  {
    bg1: 'white'
  },
  {
    bg1: 'black'
  },
  {
    bg1: 'cyan'
  },
  {
    bg1: 'yellow-12'
  },
])

let colorsRails = ref([
  {
    bg1: 'red-8'
  },
  {
    bg1: 'blue-10'
  },
  {
    bg1: 'blue-3'
  },
  {
    bg1: 'yellow'
  },
  {
    bg1: 'green'
  },
  {
    bg1: 'black'
  },
  {
    bg1: 'deep-orange'
  },
  {
    bg1: 'grey'
  },

])

function onSelect(item, i) {
  selectBoard.value[i] = item
}

async function onOrcamento() {
  console.log('onOrcamento:', selectBoard.value)


  let subject = `Contact - ${name.value}`
  let text = `Name: ${name.value}, Email: ${email.value}, Board shape/style: ${selectBoard.value[0].label}, Board size: ${selectBoard.value[1]}, Rails configuration: ${selectBoard.value[2].label}, Tail models: ${selectBoard.value[3].label}, Stringer: ${selectBoard.value[4].label}, Mesh: ${selectBoard.value[5].label}, Channels: ${selectBoard.value[6].label}, Deck contours: ${selectBoard.value[7].label}, Color: ${selectBoard.value[8].bg1}/${selectBoard.value[8].bg2}`
  let html = `
    <p>Name: ${name.value}</p>
    <p>Email: ${email.value}</p>
    <p>Board shape/style: ${selectBoard.value[0].label}</p>
    <p>Board size: ${selectBoard.value[1]}</p>
    <p>Rails configuration: ${selectBoard.value[2].label}</p>
    <p>Tail models: ${selectBoard.value[3].label}</p>
    <p>Stringer: ${selectBoard.value[4].label}</p>
    <p>Mesh: ${selectBoard.value[5].label}</p>
    <p>Channels: ${selectBoard.value[6].label}</p>
    <p>Deck contours: ${selectBoard.value[7].label}</p>
    <p>Color: ${selectBoard.value[8].bg1}/${selectBoard.value[8].bg2}</p>
  `

  let isEmail = [
    'singleboards@usa.com',
    email.value
  ]

  let dados = {
    email: isEmail,
    subject: subject,
    html: html,
    text: text
  }

  let val = {
    functions: 'sendContato',
    data: dados
  }

  console.log(val)
  let result = await global.sendHttpCall(val)
  console.log(result)

  if(!result.error) {
    await global.handleCallback({
      message: 'Sent successfully.',
      type: 'positive'
    })
    onReset()

  } else {
    await global.handleCallback({
      message: 'Error sending your message.',
      type: 'negative'
    })
  }
}
</script>

<style>

</style>
