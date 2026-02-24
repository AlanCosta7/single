<template >
  <div class="row items-start justify-center full-width relative-position bg-dark">
    <q-img
      class="hero-banner"
      src="https://firebasestorage.googleapis.com/v0/b/quality-upholstery.appspot.com/o/single%2Fgaleria%2F55b5d9fd-88a7-4004-841d-a7bf498bf2d8_1600x1600?alt=media&token=8d0d34df-d77d-47e5-9961-a114aebc1f01"
      width="100vw"
      :height="isMobile?'950px':'750px'"
      spinner-color="primary"
      spinner-size="82px"
    >
    <div class="absolute-full backgrounddark destaque-overlay">
      <div class="column q-pa-xl text-left text-white absolute-top-left store-stack z-top">
        <div class="title">Store</div>
        <div class="title opacity50">Store</div>
        <div class="title opacity25">Store</div>
      </div>

      <div class="column  destaque-content">
        <div class="text-center text-h4 q-pa-xl text-white destaque-title">{{ t('storeTitle') }}</div>
        <div v-if="lista.length && isMobile" class="cards-scroll">
          <div
            v-for="(item, i) in lista"
            :key="item.id || i"
            class="destaque-card card-item card-snap"
          >
            <Card :card="item" class="text-dark" />
          </div>
        </div>
        <div v-else-if="lista.length" class="row items-center justify-around full-width cards-grid">
          <q-item v-for="(item, i) in lista" :key="item.id || i" class="col-xs-12 col-sm-auto text-dark destaque-card card-item">
            <Card :card="item" />
          </q-item>
        </div>
        <q-item v-else class="my-card">
          <q-card class="bg-transparent" flat>
            <q-card-section>
              <div class="text-h6">{{ t('noProduct') }}</div>
            </q-card-section>
          </q-card>
        </q-item>

        <div class="row items-center justify-center q-mt-xl full-width">
          <q-btn color="secondary" rounded :label="t('more')" @click="onMore" />
        </div>
      </div>

    </div>
    </q-img>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useGlobalStore } from '../stores/globalStore'
import Card from "../components/Card.vue";
import {useI18n} from 'vue-i18n'
import { useQuasar } from 'quasar'
import { useRouter } from 'vue-router'

const {t} = useI18n()
const global = useGlobalStore()
const $q = useQuasar()
const isMobile = computed(() => $q.screen.lt.md)
const router = useRouter()
const lista = computed(() => [...global.listaProduto].sort((a, b) => Number(a.data.index) - Number(b.data.index)).filter(v => v.data.destaque))

console.log('lista', lista.value)
function onMore() {
  router.push({name: 'store'})
}
</script>

<style >
.hero-banner {
  min-height: 750px;
}

.backgrounddark {
  background: rgba(0, 0, 0, .7) !important;
}

.destaque-overlay {
  padding: 24px;
}

.store-stack {
  pointer-events: none;
}

.destaque-content {
  margin-left: 220px;
}

.destaque-title {
  max-width: 900px;
  margin: 0 auto;
}

.cards-grid {
  gap: 12px;
}

.cards-scroll {
  width: 100%;
  display: flex;
  gap: 12px;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  padding: 8px 4px 16px;
}

.cards-scroll::-webkit-scrollbar {
  height: 8px;
}

.cards-scroll::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.35);
  border-radius: 999px;
}

.card-snap {
  scroll-snap-align: center;
  flex: 0 0 auto;
}

.card-item {
  padding: 8px;
  width: 100%;
}

.destaque-card {
  border: 2px solid transparent;
  border-radius: 14px;
  transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease;
}

.destaque-card:hover {
  border-color: #f2f2f2;
  box-shadow: 0 0 18px rgba(255, 255, 255, 0.28);
  transform: translateY(-3px);
}

@media (min-width: 601px) {
  .cards-scroll {
    display: none;
  }
}

@media (max-width: 1024px) {
  .store-stack {
    opacity: 0.35;
  }

  .destaque-content {
    margin-left: 0;
  }

  .destaque-title {
    font-size: 1.6rem;
    line-height: 1.3;
    padding: 16px 8px;
  }
}

@media (max-width: 600px) {
  .hero-banner {
    min-height: 100vh;
  }

  .destaque-overlay {
    padding: 12px;
  }

  .store-stack {
    position: static;
    padding: 0 0 12px 0;
    opacity: 0.28;
  }

  .destaque-title {
    font-size: 1.2rem;
    padding: 8px;
  }

  .cards-scroll {
    gap: 8px;
  }

  .card-item {
    min-width: 280px;
    max-width: 280px;
    padding: 4px 0;
  }
}
</style>
