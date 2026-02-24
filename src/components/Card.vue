<template>
  <q-card v-if="card && card.data"  @click="onClick(card.data.slug)" class="cursor-pointer" style="width: 250px; height: 400px;">
    <q-img v-if="card.data.img[0]" :src="`https://firebasestorage.googleapis.com/v0/b/quality-upholstery.appspot.com/o/single%2Fgaleria%2F${card.data.img[0]}_200x200?alt=media`" :ratio="1"  :aria-label="`Imagem ${card.data.title}`" />
    <q-responsive :ratio="1" v-if="card.data.video && card.data.video[0]" >
      <video controls width="250px" height="250px" :src="card.data.video[0]"></video>
    </q-responsive>
    <q-card-section>
      <div class="text-subtitle1 text-center text-bold">{{ card.data.title }}</div>
    </q-card-section>
    <q-card-section class="text-center">
      <div class="text-h5 text-center" v-if="locale === 'pt-BR'">R${{ card.data.valor_br }}</div>
      <div class="text-h5 text-center" v-else>U${{ card.data.valor }}</div>

    </q-card-section>
  </q-card>
</template>

<script setup>
import { computed } from "vue";
import { useRouter } from 'vue-router'
import {useI18n} from 'vue-i18n'

const { locale } = useI18n({ useScope: 'global' })

const router = useRouter()
const props = defineProps(['card'])
const card = computed(() => props.card)

function onClick(item) {
  console.log(item)
  router.push({name: 'checkout', params: {id: item}})

}

</script>

<style>

</style>
