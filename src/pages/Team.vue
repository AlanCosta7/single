<template>
    <section class="relative-position" v-if="team">
      <q-img
        :src="team.data.img"
        style="margin-top: -80px; height: 150vh;"
        spinner-color="primary"
        spinner-size="82px"
      >
      <div class="absolute-full justify-center row q-pa-xl" >
        <div class="col-12 flex flex-center">
          <h1 class="text-center text-weight-bolder text-uppercase q-pt-xl">Team</h1>
          <div class="text-justify" style="max-width: 1200px;" v-html="text"></div>
        </div>
        <div class="q-my-xl">
          <q-img
            src="../assets/logo_t.svg"
            width="150px"
            spinner-color="primary"
            spinner-size="82px"
          />
        </div>
      </div>
    </q-img>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useGlobalStore } from '../stores/globalStore'

const global = useGlobalStore()

const team = computed(() => global.team)

const lang = computed(() => global.lang)

const text = computed(() => {
  return lang.value == 'en-US'?team.value?.data?.text:team.value?.data.text_br
})
</script>

<style>

</style>
