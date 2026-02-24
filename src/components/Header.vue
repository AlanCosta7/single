<template>
  <div v-if="home">
    <q-img
      :ratio="8/16"
      :src="home.data.img"
      width="100vw"
      height="100vh"
      spinner-color="primary"
      spinner-size="82px"
    >
      <div class="absolute-full flex flex-center column">
        <div>
          <q-img
            src="../assets/logo_t.svg"
            width="300px"
            spinner-color="primary"
            spinner-size="82px"
          />
        </div>
        <!-- <h3 class="text-weight-bolder text-center">we are under maintenance</h3> -->
      </div>
    </q-img>
  </div>
</template>

<script setup>
  import { ref, computed } from 'vue'
  import { useGlobalStore } from '../stores/globalStore'

  const global = useGlobalStore()
  const home = computed(() => global.home)


</script>

<style>

</style>
