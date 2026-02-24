<template>
    <section class="relative-position column flex flex-center fit">
      <q-img
        src="https://firebasestorage.googleapis.com/v0/b/quality-upholstery.appspot.com/o/single%2Fteam%2Fphoto_2024-05-06%2013.41.59_1600x1600.webp?alt=media&token=44ef995a-269b-4c83-9c7d-4090bd9359e0"
        style="margin-top: -80px"
        width="100vw"
        height="400px"
        spinner-color="primary"
        spinner-size="82px"
      >
      <div class="absolute-full justify-center row q-pa-xl" >
        <div class="col-12 flex flex-center">
          <h1 class="text-center text-weight-bolder text-uppercase q-pt-xl">Store</h1>
        </div>
      </div>
      </q-img>

      <div class="full-width row q-pa-md q-my-lg" style="max-width: 1200px;">
        <q-space />
        <q-input v-model="text" text-color="primary" @update:model-value="filterText" bg-color="white" outlined rounded style="width: 300px;" type="text" :label="t('search')" >
          <template v-slot:append>
            <q-icon name="search" />
          </template>
        </q-input>
      </div>
      <div style="max-width: 1200px;" class="q-pa-md">
        <div  class="justify-around row items-start q-gutter-md" >
          <Card :card="item" v-for="(item, i) in options" :key="i" class="col-xs-10 col-md-3" />
          <q-card class="bg-transparent" flat v-if="!options.length">
            <q-card-section>
              <div class="text-h6">Nenhum produto encontrado</div>
            </q-card-section>
          </q-card>
        </div>
      </div>
      <!--
      <div class="q-pa-xl">
        <q-img
          src="../assets/construction.svg"
          style="width: 80vw; max-width: 400px"
          spinner-color="primary"
          spinner-size="82px"
        />

        <div>
          <h6 class="text">{{ t('construcao')}}</h6>
        </div>


      </div>
      -->

  </section>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useGlobalStore } from '../stores/globalStore'
import Card from "../components/Card.vue";
import {useI18n} from 'vue-i18n'

const {t} = useI18n()
const global = useGlobalStore()

let text = ref(null)

let options = ref([])

const lista = computed(() => global.listaProduto.sort((a, b) => Number(a.data.index) - Number(b.data.index)))

watch(lista, async (newDoc, oldDoc) => {
  if (newDoc) {
    options.value = newDoc
  }
})

function filterText(val) {
  console.log('val', val)
  const needle = val.toLowerCase()
  options.value = lista.value.filter(v => v.data.title.toLowerCase().indexOf(needle) > -1)

}

onMounted(() => {
  options.value = lista.value
})

</script>

<style>

</style>
