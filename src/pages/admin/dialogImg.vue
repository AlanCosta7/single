<template>
  <q-dialog v-model="dialogImg" persistent maximized>
    <q-card>
      <q-toolbar class="bg-secondary text-white">
          <q-toolbar-title>
            Imagens da Galeria
          </q-toolbar-title>

          <div class="q-pt-md">
            <q-file outlined v-model="files" style="width: 300px;" color="white" bottom-slots label="Upload de imagem" multiple accept=".jpg, .png, image/*" @rejected="onRejected">
              <template v-slot:prepend>
                <q-icon name="cloud_upload" />
              </template>
              <template v-slot:after>
                <q-btn round dense flat :disable="!files" icon="send" @click="send()"  />
              </template>
            </q-file>
          </div>
          <div>
            <q-btn flat round dense icon="close" @click="fechar()" />
          </div>
      </q-toolbar>

      <q-card-section>
        <!-- Carregar e selecionar -->
        <q-list class="row items-center">
          <q-item clickable v-ripple v-for="(item, i) in lista" :key="i" @click="selectItem(item)">
            <q-item-section avatar>
              <q-img
                :src="item.img_200"
                width="200px"
                spinner-color="primary"
                spinner-size="82px"
              />
            </q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { Notify, Dialog } from "quasar";
import { useGlobalStore } from "../../stores/globalStore";

const global = useGlobalStore();
const props = defineProps(['dialogImg', 'size'])
const emit = defineEmits(['fechar', 'selectImg'])

const dialogImg = computed(() => props.dialogImg)
const size = computed(() => props.size)

const lista = computed(() => {
  console.log('listaGaleria:', global.listaGaleria)
  return global.listaGaleria.filter((m) => m.img_200)
})

let files = ref(null)

function fechar() {
  global.getImg()
  emit('fechar')
}

function onRejected (rejectedEntries) {
  Notify.create({
    type: 'negative',
    message: `${rejectedEntries.length} arquivo(s) não passou(m) nas restrições de validação`,
    timeout: 2000,
  })
}

function send() {
  console.log('files:', files.value)
  files.value.forEach(el => {

    global.uploadPhotoURL(el)
  });
  files.value = null
  fechar()
  global.getImg()
}

function selectItem(item) {
  let r
  console.log(item, size.value)
  let result  = global.listaGaleria.filter(f => f.id == item.id)
  switch (size.value) {
    case '200':
      r = result.find(f => 'img_200' in f)
      emit('selectImg', r.img_200)
    case '400':
      r = result.find(f => 'img_400' in f)
      emit('selectImg', r.img_400)
    case '600':
      r = result.find(f => 'img_600' in f)
      emit('selectImg', r.img_600)
    case '800':
      r = result.find(f => 'img_800' in f)
      emit('selectImg', r.img_800)
    case '1600':
      r = result.find(f => 'img_1600' in f)
      emit('selectImg', r.img_1600)
      break;

    default:
      break;
  }

  console.log('result', r)

}

onMounted(async () => {
  await global.getImg()
})
</script>

<style>

</style>
