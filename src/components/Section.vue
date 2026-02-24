<template>
  <section class="relative-position	" :id="item.link">
    <q-img
      :src="item.img"
      width="100vw"
      height="90vh"
      spinner-color="primary"
      spinner-size="82px"
    >
    <div class="" :class="item.direcao.value?'absolute-left':'absolute-right'" style="height: 96vh; width: 100%; max-width: 650px;">
      <div class="column q-pa-xl" :class="item.direcao.value?'absolute-top-left':'absolute-top-right'">
        <div class="title">{{ item.title }}</div>
        <div class="title opacity50">{{ item.title }}</div>
        <div class="title opacity25">{{ item.title }}</div>
      </div>
      <div class="absolute-bottom q-gutter-lg q-pa-md" style="bottom: 100px;">
        <div class="text-center text-h6">{{ text }}</div>
        <div class="text-center">
          <q-btn color="secondary" rounded :label="t(item.btn)" @click="onClick(item.link)" />
        </div>
      </div>
    </div>
    </q-img>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import {useI18n} from 'vue-i18n'

const {t} = useI18n();
const router = useRouter()
const props =  defineProps(['item', 'lang'])

const item = computed(() => props.item)
const lang = computed(() => props.lang)

const text = computed(() => {
  return lang.value == 'en-US'?item.value.text:item.value.text_br
})

function onClick(item) {
  router.push({name: item})
}

</script>

<style>

</style>
