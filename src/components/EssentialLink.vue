<template>
  <q-item
    clickable
    @click="onRouter(link)"
    class="col-auto"
  >
    <q-item-section>
      <q-item-label class="text-h6">{{ t(props.title) }}</q-item-label>
    </q-item-section>
  </q-item>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {useI18n} from 'vue-i18n'

const {t} = useI18n();

const router = useRouter()
const route = useRoute()

let id = computed(() => route.name)

defineOptions({
  name: 'EssentialLink'
})

const props = defineProps({
  title: {
    type: String,
    required: true
  },

  caption: {
    type: String,
    default: ''
  },

  link: {
    type: String,
    default: '#'
  },

  icon: {
    type: String,
    default: ''
  }
})

function onRouter(item) {
  console.log('onRouter', id.value, item)
  router.push({name: item})
  // if (id.value !== 'index') {
  // }

  // setTimeout(() => {
  //   var scrollDiv = document.getElementById(`${item}`).offsetTop
  //   window.scrollTo({ top: scrollDiv, behavior: 'smooth' });
  // }, 100);
}

</script>
