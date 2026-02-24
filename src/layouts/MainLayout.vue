<template>
  <q-layout view="hHr lpR fff">
    <q-header class="transparent dimmed">
      <q-toolbar class="z-top row">
        <q-toolbar-title class="col-auto">
          <q-img
            :src="logo_br"
            width="150px"
            class="z-top"
            spinner-color="primary"
            spinner-size="82px"
          />
        </q-toolbar-title>
        <q-space class="col" />

        <div class="col-5 row items-center justify-around mobile-hide">
          <EssentialLink
            v-for="link in linksList"
            :key="link.title"
            v-bind="link"
          />
          <q-btn
            flat
            dense
            round
            icon="shopping_cart"
            aria-label="shopping_cart"
            @click="openCarrinho()"
          >
          <q-badge v-if="carrinho.length" color="red" floating>{{ carrinho.length }}</q-badge>
          </q-btn>

          <q-btn
            class="mobile-only"
            flat
            dense
            round
            icon="menu"
            aria-label="Menu"
            @click="toggleLeftDrawer"
          />
        </div>
        <q-space />

        <div class="col-auto ">
          <q-btn-dropdown
            flat
            color="white"
            size="sm"
            no-caps
            :label="locale === 'en-US' ? 'EN' : 'PT'"
            icon="language"
          >
            <q-list>
              <q-item clickable v-close-popup :class="locale == 'en-US'?'bg-primary text-white':''" @click="changeLanguage('en-US')">
                <q-item-section avatar>
                  <q-avatar>
                    <q-img
                      src="../assets/estados-unidos-da-america.png"
                      :ratio="1"
                      width="80px"
                      spinner-color="primary"
                      spinner-size="82px"
                    />
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label>English</q-item-label>
                </q-item-section>
              </q-item>

              <q-item clickable v-close-popup :class="locale == 'pt-BR'?'bg-primary text-white':''" @click="changeLanguage('pt-BR')">
                <q-item-section avatar>
                  <q-avatar>
                    <q-img
                      src="../assets/bandeira-do-brasil.png"
                      :ratio="1"
                      width="80px"
                      spinner-color="primary"
                      spinner-size="82px"
                    />
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label>Portuguese</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-btn-dropdown>
        </div>

        <div class="col-auto q-ml-xl mobile-only">
          <q-btn color="white" icon="menu" flat @click="leftDrawerOpen = true" />
        </div>

      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="leftDrawerOpen"
      bordered
    >
      <q-list>
        <q-item-label
          header
        >
          Menu
        </q-item-label>

        <EssentialLink
          v-for="link in linksList"
          :key="link.title"
          v-bind="link"
          @click="leftDrawerOpen = false"
        />
        <div>0.0.2</div>

      </q-list>
    </q-drawer>

    <Carrinho v-if="dialogPay" />
    <Footer />
    <q-page-container>

      <router-view />

    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import EssentialLink from 'components/EssentialLink.vue'
import Footer from 'components/Footer.vue'
import logo_br from '../assets/logo_br.svg'
import Carrinho from 'components/Carrinho.vue'
import { useGlobalStore } from '../stores/globalStore'
import {useI18n} from 'vue-i18n'

const global = useGlobalStore()
let dialogPay = computed(() => global.dialogPay)
const { locale } = useI18n({ useScope: 'global' })
let carrinho = computed(() => global.carrinho)



defineOptions({
  name: 'MainLayout'
})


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

const leftDrawerOpen = ref(false)

function toggleLeftDrawer () {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

function openCarrinho() {
  global.setDialogPay(true)
}

function changeLanguage(item) {
  locale.value = item;
  global.setLang(item)
}

onMounted(() => {
  global.promiseAll()
})
</script>
