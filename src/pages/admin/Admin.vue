<template>
  <div class="bg-white">
    <q-tabs
      v-model="tab"
    >
      <q-tab name="home" label="Home" />
      <q-tab name="team" label="Team" />
      <q-tab name="store" label="Store" />
      <q-tab name="footer" label="Footer" />
    </q-tabs>

    <q-tab-panels v-model="tab" animated>
      <q-tab-panel name="home">
        <Model :form="formHome" />
      </q-tab-panel>
      <q-tab-panel name="team">
        <Model :form="formTeam" />
      </q-tab-panel>
      <q-tab-panel name="store">
        <Product />
      </q-tab-panel>
      <q-tab-panel name="footer">
        <Lista :form="formFooter" />
      </q-tab-panel>
    </q-tab-panels>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useGlobalStore } from "../../stores/globalStore";
import Model from "./model.vue";
import Product from "./product.vue";
import Lista from "./lista.vue";

const global = useGlobalStore();
let tab = ref('home')

let formHome = computed(() => global.home)

let formTeam = computed(() => global.team)

let formFooter = computed(() => global.footer)

</script>

<style>

</style>
