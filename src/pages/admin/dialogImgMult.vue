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
        <q-list class="row items-center q-gutter-md">
          <q-item :class="itemInclude(item.id)?'itemInclude':''" clickable v-ripple v-for="(item, i) in lista" :key="i" @click="selectItem(item)">

            <q-item-section avatar>
              <div class="absolute-top-right z-top q-ma-xs">
                <q-btn color="negative" aria-label="Deletar imagem" icon="close" size="xs" round @click.stop="deletImg(item)" />
              </div>
              <q-img

                :src="item.img_200"
                width="100px"
                spinner-color="primary"
                spinner-size="40px"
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
const props = defineProps(['dialogImg', 'size', 'itensImg'])
const emit = defineEmits(['fechar', 'selectImg', 'removeImg'])

const dialogImg = computed(() => props.dialogImg)
const size = computed(() => props.size)
const itensImg = computed(() => props.itensImg?.data?.img)

const lista = computed(() => {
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
  files.value.forEach(el => {

    global.uploadPhotoURL(el)
  });
  files.value = null
  fechar()
}

async function pegarImg () {
  await global.getImg();
}

function selectItem(item) {
  let r

  if(itemInclude(item?.id)) {
    emit('removeImg', item?.id)
    return
  }

  let result  = global.listaGaleria.filter(f => f.id == item.id)
  r = result.find(f => 'img_200' in f)
  emit('selectImg', r.id)
}

function itemInclude(item) {
  return itensImg.value.includes(item)
}

function deletImg(item) {
  console.log('deletImg', item)
  Dialog.create({
    title: "Excluir",
    message: "Tem certeza que excluir essa imagem?",
    cancel: true,
    persistent: true,
  })
    .onOk(async () => {
      global.deletImg(item)
    })
    .onCancel(() => {
      return false
    })
    .onDismiss(() => {
      return false
    });

}

onMounted(async () => {
  await global.getImg()
})
</script>

<style>
.itemInclude {
  border: 3px solid greenyellow;
}
</style>
