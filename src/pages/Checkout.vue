<template>
  <div v-if="selecProduct" class="row items-start justify-around q-py-xl">
    <div class="col-md-10 col-xs-10 q-pa-md">
      <q-breadcrumbs>
        <q-breadcrumbs-el label="Home" class="cursor-pointer" @click="onRouter('index')" />
        <q-breadcrumbs-el label="Store" class="cursor-pointer" @click="onRouter('store')" />
        <q-breadcrumbs-el :label="selecProduct.data.title" />
      </q-breadcrumbs>
    </div>
    <div class="col-md-4 col-xs-10 q-pa-md">
      <q-carousel
        animated
        v-model="slide"
        arrows
        control-color="white"
        navigation
        infinite
      >
      <template v-if="selecProduct.data.img && selecProduct.data.img.length">
        <q-carousel-slide v-for="(item, i) in selecProduct.data.img" :key="i" :name="i" :img-src="`https://firebasestorage.googleapis.com/v0/b/quality-upholstery.appspot.com/o/single%2Fgaleria%2F${item}_600x600?alt=media`" />
      </template>
      <template v-if="selecProduct.data.video && selecProduct.data.video.length">
        <q-carousel-slide v-for="(item, i) in selecProduct.data.video" :key="i" :name="i">
          <q-responsive :ratio="1" >
            <video controls width="250px" height="250px" :src="item"></video>
          </q-responsive>
        </q-carousel-slide>
      </template>
      </q-carousel>

      <q-img
        v-if="!selecProduct.data.img.length && !selecProduct.data.video.length"
        class="rounded-borders	"
        :src="selecProduct.data.img"
        spinner-color="primary"
        spinner-size="82px"
      >
        <template v-slot:error>
          <div class="absolute-full flex flex-center bg-negative text-white">
            Cannot load image
          </div>
        </template>
      </q-img>
    </div>
    <div class="col-md-6 col-xs-10">
      <div>
        <h6>{{ selecProduct.data.title }}</h6>
      </div>
      <div class="text-bold">{{ t('description') }}</div>
      <p v-html="text"></p>

      <div class="column items-start q-mt-md" v-if="listaTamanho">
        <div class="text-bold q-my-lg">{{ t('tamanho') }}</div>
        <div class="q-gutter-md">
          <q-btn :color="item==selectItem?'primary':'white'" :text-color="item==selectItem?'white':'black'" v-for="(item, i) in listaTamanho" :key="i" round :label="item" @click="onClick(item)" />
        </div>
      </div>

      <div class="column items-start q-mt-md" v-if="listaColor">
        <div class="text-bold q-my-lg">{{ t('color') }}</div>
        <div v-for="(item, i) in listaColor" :key="i" style="width: 150px; height: 50px;" class=" q-ma-md row items-center" @click="onClickColor(item)" >
            <q-radio v-model="selectColor" :val="item" />
            <div style="width: 50px; height: 50px;" :class="`bg-${item.bg1}`" class="col-6 rounded-borders shadow-1" ></div>
            <div style="width: 50px; height: 50px;" :class="`bg-${item.bg2}`" class="col-6 rounded-borders shadow-1"></div>
        </div>
      </div>

      <div class="column items-start q-mt-md text-h6">
        <div class="text-bold q-my-md">{{ t('formaPagamento') }}</div>
        <div class="column justify-start items-start" v-if="locale === 'pt-BR'" >
          <div> <span><q-icon name="credit_card" /></span> {{ t('card') }}: <span>{{t('$')}} {{ valor_br }}</span></div>
          <div v-if="selecProduct.data.valor_pix && getLang == 'pt-BR'"><span><q-icon name="pix" /></span> Pix: <span>{{t('$')}} {{ valor_pix }}</span></div>
        </div>

        <div class="column justify-start items-start" v-else >
          <div> <span><q-icon name="credit_card" /></span> {{ t('card') }}: <span>{{t('$')}} {{ valor }}</span></div>
        </div>
      </div>

      <div class="q-my-md row items-center justify-between">
        <div class="row items-center col-md-3">
          <q-btn color="grey" icon="remove" :disable="amount <=1" @click="onRemove" />
          <div class=" bg-grey-3 flex flex-center" style="width: 40px; height: 40px;">
            {{ amount }}
          </div>
          <q-btn color="grey" icon="add" @click="onAdd" />
        </div>
        <div class="col-xs-10 col-md-6 q-my-md">
          <q-btn color="secondary" rounded icon="add_shopping_cart" :label="t('adicionarCarrinho')" @click="setDialogPay()" />
        </div>
      </div>
    </div>


  </div>
</template>

<script setup>
  import { computed, onMounted, ref, watch } from 'vue'
  import { useGlobalStore } from '../stores/globalStore'
  import { useRoute, useRouter } from 'vue-router'
  import {useI18n} from 'vue-i18n'

const { locale } = useI18n({ useScope: 'global' })

  const {t} = useI18n()
  const global = useGlobalStore()
  const route = useRoute()
  const router = useRouter()

  let selectItem = ref(null)
  let selectColor = ref(null)
  let amount = ref(1)
  let valor = ref(0)
  let valor_br = ref(0)
  let valor_pix = ref(0)
  let slide = ref(0)

  const lang = computed(() => global.lang)
  let getLang = computed(() => global.getLang)

  const text = computed(() => {
    return lang.value == 'en-US'?selecProduct.value?.data?.text:selecProduct.value?.data.text_br
  })
  let id = computed(() => route.params.id)
  const validarDados = computed(() => amount.value >= 1 && selectColor.value && selectItem.value  )

  let selecProduct = computed(() => global.listaProduto.find((v) => v.data?.slug == id.value))

  let listaTamanho = computed(() => selecProduct.value?.data?.value?.map((m) => m.size))
  let selectTamanho = computed(() => selecProduct.value?.data?.value?.find((m) => m.size == selectItem.value ))
  console.log('selectTamanho:', selectTamanho.value)

  let listaColor = computed(() => {
    console.log('selectTamanho:', selectTamanho.value?.color)
      return selectTamanho.value?.color?.map(m => {

        let bg1 = m.split(',')[0]
        let bg2 = m.split(',')[1]

        return {
          bg1: bg1,
          bg2: bg2,
        }
      })
  })

  watch(selecProduct, async (newDoc, oldDoc) => {
    if(newDoc) {
      console.log('newDoc', newDoc)
      valor.value = Number(newDoc?.data?.valor)
      valor_br.value = Number(newDoc?.data?.valor_br)
      valor_pix.value = Number(newDoc?.data?.valor_pix)
    }
  })


  function onClick(item) {
    selectItem.value = item
    selectColor.value = null
  }

  function onClickColor(item) {
    selectColor.value = item
  }

  function onAdd() {
    amount.value++
    valor.value = Number(selecProduct.value.data.valor) * amount.value
    valor_br.value = Number(selecProduct.value.data.valor_br) * amount.value
    valor_pix.value = Number(selecProduct.value.data.valor_pix) * amount.value
  }

  function onRemove() {
    if(amount.value != 1) {
      amount.value--
      valor.value = Number(selecProduct.value.data.valor) * amount.value
      valor_br.value = Number(selecProduct.value.data.valor_br) * amount.value
      valor_pix.value = Number(selecProduct.value.data.valor_pix) * amount.value
    }
  }

  async function setDialogPay() {

    let text1 = selectColor.value?.bg1?selectColor.value?.bg1:''
    let text2 = selectColor.value?.bg2?selectColor.value?.bg2:''
    let text3 = ''

    if(selectItem.value) {
      text3 = `Tamanho: ${selectItem.value}`
    }

    if (text1 && text2) {
      text3 = text3 + `; Cor: ${selectColor.value?.bg1}/${selectColor.value?.bg2} `
    }

    global.addCarrinho({
      id: selecProduct.value.id,
      description: text3,
      amount: amount.value,
      title: selecProduct.value.data.title,
      img: selecProduct.value.data.img,
      valor: valor.value,
      valor_br: valor_br.value,
      valor_pix: valor_pix.value,
    })

    await global.setDialogPay(true)
  }

  function onRouter(item) {
    router.push({name: item})
  }

  onMounted(() => {
    console.log('selecProduct:', selecProduct.value)
    if(selecProduct.value) {

      valor.value = Number(selecProduct.value?.data?.valor)
      valor_br.value = Number(selecProduct.value?.data?.valor_br)
      valor_pix.value = Number(selecProduct.value?.data?.valor_pix)
    }
  })
</script>

<style>
.borda {
  border: solid .1px #1976D2;
}
</style>
