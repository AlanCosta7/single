<template>
  <q-footer v-if="footer">
    <div class="row justify-center full-width">
      <div class="row items-center justify-between q-pa-md full-width" style="max-width: 1000px;">
        <div :class="mobile?'col-12 text-center q-my-lg':''">
          <q-img
            src="../assets/logo_t.svg"
            width="100px"
            spinner-color="primary"
            spinner-size="82px"
          />
        </div>
        <div class=" items-center justify-around" :class="mobile?'column col-12':'row'">
          <EssentialLink
            v-for="link in linksList"
            :key="link.title"
            v-bind="link"
          />
        </div>
      </div>
      <div class="row items-center justify-between q-pa-md full-width q-gutter-md" style="max-width: 1000px;">
        <div class="row col-xs-10 col-md-3 items-center justify-start">
          <q-icon size="sm" name="email" />
          <a class="q-mx-xs" :href="`mailto:${footer.data.email}`">{{ footer.data.email }}</a>
        </div>
        <div class="row col-xs-10 col-md-3 items-center justify-start">
          <q-icon size="sm" name="phone" />
          <div class="q-mx-xs">{{ footer.data.phone }}</div>
        </div>
        <div class="row col-xs-10 col-md-3 items-start justify-start">
          <q-icon size="sm" name="room" />
          <div class="q-mx-xs col wrap">{{ footer.data.address }}</div>
        </div>
        <div class="row col-xs-10 col-md-2" :class="mobile?'justify-start':'justify-end'">
          <div>
            <div>{{ t('followUs') }}</div>
            <!-- <q-btn color="primary" icon="fa-brands fa-facebook" round flat @click="onClick('facebook')" /> -->
            <q-btn color="white" icon="fa-brands fa-instagram" round flat @click="onClick(footer.data.instagram)" />
          </div>
        </div>
      </div>
    </div>
  </q-footer>
</template>

<script setup>
import EssentialLink from 'components/EssentialLink.vue'
import { openURL } from 'quasar'
import { computed } from 'vue'
import { useGlobalStore } from '../stores/globalStore'
import {useI18n} from 'vue-i18n'

const {t} = useI18n()

const global = useGlobalStore()
const mobile = computed(() => global.mobile)
let footer = computed(() => global.footer)

const linksList = [
  {
    title: 'home',
    link: 'index'
  },
  {
    title: 'team',
    link: 'team'
  },
  {
    title: 'store',
    link: 'store'
  },
  {
    title: 'shaping_room',
    link: 'shaping_room'
  }
]

function onClick(item) {
  let urlBasic = `https://www.instagram.com/${item}`
  openURL(urlBasic)
}
</script>

<style>

</style>
