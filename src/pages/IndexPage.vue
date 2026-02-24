<template>
  <q-page class="column flex flex-center">
    <Header style="margin-top: -80px;" id="index" />

    <Destaque id="store" />

    <div v-for="(item, i) in listaSection" :key="i" >
      <Section v-if="item" :item="item" :lang="lang" />
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import Header from "../components/Header.vue";
import Section from "../components/Section.vue";
import { useGlobalStore } from '../stores/globalStore'
import Destaque from "./Destaque.vue";
import {useI18n} from 'vue-i18n'

const global = useGlobalStore()
const {t} = useI18n()
const listaSection = computed(() => global.home?.data?.lista.sort((a, b) => Number(a.index) - Number(b.index)))
const lang = computed(() => global.lang)

</script>
