<template>
  <div v-if="currentUser" class="row justify-center relative-position">
    <div style="width: 80vw; max-width: 1200px">
      <div>
        <h1
          class="text-center text-weight-bolder"
          style="width: 80vw; max-width: 400px"
        >
          Produtos
        </h1>
      </div>
      <div class="row items-start justify-around">
        <div class="col-xs-12 col-md-4">
          <q-list bordered class="column items-start">
            <q-item
              clickable
              v-ripple
              v-for="(item, i) in listaProduto"
              :key="i"
              @click="setItem(item)"
            >
              <q-item-section avatar v-if="item && item.data && 'img' in item.data">
                <q-img
                  v-if="item.data.img[0]"
                  :src="`https://firebasestorage.googleapis.com/v0/b/quality-upholstery.appspot.com/o/single%2Fgaleria%2F${item.data.img[0]}_200x200?alt=media`"
                  width="200px"
                  spinner-color="primary"
                  spinner-size="82px"
                >
                  <template v-slot:error>
                    <div
                      class="absolute-full flex flex-center bg-negative text-white"
                    >
                      Cannot load image
                    </div>
                  </template>
                </q-img>
                <q-card v-else class="bg-negative" style="width: 200px; height: 200px;">

                </q-card>

              </q-item-section>
              <q-item-section v-if="item && item.data && 'title' in item.data">{{ item.data.title }}</q-item-section>
            </q-item>
          </q-list>
          <div class="q-my-md">
            <q-btn
              color="primary"
              icon="add"
              label="Add service"
              @click="onAdd()"
            />
          </div>
        </div>
        <div class="col-xs-12 col-md-6" v-if="form">
          <q-form @submit="onSubmit" @reset="onReset" class="q-gutter-md">
            <div>
              <q-responsive :ratio="1">
                <q-carousel
                  v-if="form.data.img.length"
                  animated
                  v-model="slide"
                  arrows
                  control-color="accent"
                  navigation
                  infinite
                >
                  <q-carousel-slide v-for="(item, i) in form.data.img" :key="i" :name="i" :img-src="`https://firebasestorage.googleapis.com/v0/b/quality-upholstery.appspot.com/o/single%2Fgaleria%2F${item}_600x600?alt=media`" />
                </q-carousel>
                <q-card v-else style="width: 200px; height: 200px;" class="bg-negative text-white flex flex-center" >
                  <q-card-section>
                    Clique aqui para selecionar as imagens
                  </q-card-section>
                </q-card>
              </q-responsive>
            </div>
            <div>
              <q-btn color="primary" label="Selecionar imagens" @click="open" />
            </div>
            <div>
              <q-input
                v-model="form.data.title"
                outlined
                type="text"
                label="Title"
              />
              <q-input
                v-model="form.data.title_br"
                outlined
                type="text"
                label="Título"
              />
            </div>
            <div>
              <q-editor
                v-model="form.data.text"
                ref="editorRef"
                placeholder="Description"
                toolbar-text-color="white"
                toolbar-toggle-color="yellow-8"
                toolbar-bg="primary"
                :toolbar="[
                  [
                    {
                      label: $q.lang.editor.align,
                      icon: $q.iconSet.editor.align,
                      fixedLabel: true,
                      list: 'only-icons',
                      options: ['left', 'center', 'right', 'justify'],
                    },
                    {
                      label: $q.lang.editor.align,
                      icon: $q.iconSet.editor.align,
                      fixedLabel: true,
                      options: ['left', 'center', 'right', 'justify'],
                    },
                  ],
                  [
                    'bold',
                    'italic',
                    'strike',
                    'underline',
                    'subscript',
                    'superscript',
                  ],
                  [
                    {
                      label: $q.lang.editor.formatting,
                      icon: $q.iconSet.editor.formatting,
                      list: 'no-icons',
                      options: [
                        'p',
                        'h1',
                        'h2',
                        'h3',
                        'h4',
                        'h5',
                        'h6',
                        'code',
                      ],
                    },
                    {
                      label: $q.lang.editor.fontSize,
                      icon: $q.iconSet.editor.fontSize,
                      fixedLabel: true,
                      fixedIcon: true,
                      list: 'no-icons',
                      options: [
                        'size-1',
                        'size-2',
                        'size-3',
                        'size-4',
                        'size-5',
                        'size-6',
                        'size-7',
                      ],
                    },
                    {
                      label: $q.lang.editor.defaultFont,
                      icon: $q.iconSet.editor.font,
                      fixedIcon: true,
                      list: 'no-icons',
                      options: [
                        'default_font',
                        'arial',
                        'arial_black',
                        'comic_sans',
                        'courier_new',
                        'impact',
                        'lucida_grande',
                        'times_new_roman',
                        'verdana',
                      ],
                    },
                    'removeFormat',
                  ],

                  ['quote', 'unordered', 'ordered', 'outdent', 'indent'],
                  ['viewsource'],
                ]"
                :fonts="{
                  arial: 'Arial',
                  arial_black: 'Arial Black',
                  comic_sans: 'Comic Sans MS',
                  courier_new: 'Courier New',
                  impact: 'Impact',
                  lucida_grande: 'Lucida Grande',
                  times_new_roman: 'Times New Roman',
                  verdana: 'Verdana',
                }"
              >
              </q-editor>

              <q-editor
                v-model="form.data.text_br"
                ref="editorRef"
                placeholder="Descrição"
                toolbar-text-color="white"
                toolbar-toggle-color="yellow-8"
                toolbar-bg="primary"
                :toolbar="[
                  [
                    {
                      label: $q.lang.editor.align,
                      icon: $q.iconSet.editor.align,
                      fixedLabel: true,
                      list: 'only-icons',
                      options: ['left', 'center', 'right', 'justify'],
                    },
                    {
                      label: $q.lang.editor.align,
                      icon: $q.iconSet.editor.align,
                      fixedLabel: true,
                      options: ['left', 'center', 'right', 'justify'],
                    },
                  ],
                  [
                    'bold',
                    'italic',
                    'strike',
                    'underline',
                    'subscript',
                    'superscript',
                  ],
                  [
                    {
                      label: $q.lang.editor.formatting,
                      icon: $q.iconSet.editor.formatting,
                      list: 'no-icons',
                      options: [
                        'p',
                        'h1',
                        'h2',
                        'h3',
                        'h4',
                        'h5',
                        'h6',
                        'code',
                      ],
                    },
                    {
                      label: $q.lang.editor.fontSize,
                      icon: $q.iconSet.editor.fontSize,
                      fixedLabel: true,
                      fixedIcon: true,
                      list: 'no-icons',
                      options: [
                        'size-1',
                        'size-2',
                        'size-3',
                        'size-4',
                        'size-5',
                        'size-6',
                        'size-7',
                      ],
                    },
                    {
                      label: $q.lang.editor.defaultFont,
                      icon: $q.iconSet.editor.font,
                      fixedIcon: true,
                      list: 'no-icons',
                      options: [
                        'default_font',
                        'arial',
                        'arial_black',
                        'comic_sans',
                        'courier_new',
                        'impact',
                        'lucida_grande',
                        'times_new_roman',
                        'verdana',
                      ],
                    },
                    'removeFormat',
                  ],

                  ['quote', 'unordered', 'ordered', 'outdent', 'indent'],
                  ['viewsource'],
                ]"
                :fonts="{
                  arial: 'Arial',
                  arial_black: 'Arial Black',
                  comic_sans: 'Comic Sans MS',
                  courier_new: 'Courier New',
                  impact: 'Impact',
                  lucida_grande: 'Lucida Grande',
                  times_new_roman: 'Times New Roman',
                  verdana: 'Verdana',
                }"
              >
              </q-editor>
            </div>
            <div>
              <q-input
                v-model="form.data.slug"
                outlined
                type="text"
                label="Slug"
              />
            </div>
            <div>
              <q-input
                v-model="form.data.valor"
                outlined
                type="text"
                label="Valor Dolar"
              />
            </div>

            <div>
              <q-input
                v-model="form.data.valor_br"
                outlined
                type="text"
                label="Valor Real"
              />
            </div>


            <div>
              <q-input
                v-model="form.data.valor_pix"
                outlined
                type="text"
                label="Valor PIX"
              />
            </div>

            <div>
              <q-input
              v-model="form.data.index"
              outlined
              type="text"
              label="Order"
              />
            </div>
            <div>
              <q-toggle
                v-model="form.data.destaque"
                label="Produto em destaque (Home)"
              />
            </div>
            <div>
              <q-btn label="Submit" type="submit" color="primary" />
              <q-btn
                label="Reset"
                type="reset"
                color="primary"
                flat
                class="q-ml-sm"
              />
              <q-btn
                label="Remove"
                @click="deleteProduto(form.id)"
                color="negative"
                class="q-ml-sm"
              />
              <q-btn
                label="Duplicar"
                @click="duplicarProduto(form.id)"
                color="info"
                class="q-ml-sm"
              />
            </div>
          </q-form>
        </div>
      </div>
    </div>
    <dialogImg :dialogImg="isDialogImg" :size="size" @fechar="fechar()" :itensImg="form" @selectImg="selectImg" @removeImg="removeImg" :type="type" />

  </div>
</template>

<script setup>
import { Dialog } from "quasar";
import { computed, ref } from "vue";
import { useGlobalStore } from "../../stores/globalStore";
import dialogImg from "./dialogImgMult.vue";

const global = useGlobalStore();
let form = ref({
  id: null,
  data: {
    img: [],
    title: "",
    text: "",
    title_br: "",
    text_br: "",
    slug: "",
    valor: "",
    valor_br: "",
    valor_pix: "",
    index: 0,
    destaque: false
  }
});
let isDialogImg = ref(false)
let size = ref('200')
let type = ref(null)
let slide = ref(0)

let listaProduto = computed(() => global.listaProduto.sort((a, b) => Number(a.data.index) - Number(b.data.index)));
let currentUser = computed(() => global.currentUser);
console.log('listaProduto', listaProduto.value)

function onAdd() {
  listaProduto.value.push({
    id: null,
    data: {
      img: [],
      title: "",
      text: "",
      title_br: "",
      text_br: "",
      slug: "",
      valor: "",
      valor_br: "",
      valor_pix: "",
      index: 0,
      destaque: false
    },
  });
}

function setItem(item) {
  form.value = item;
  if (form.value?.data?.destaque === undefined) {
    form.value.data.destaque = false;
  }
}

function onReset() {
  form.value = null;
}

async function onSubmit() {
  if (form.value.id) {
    let val = {
      collection: "produtos",
      data: form.value.data,
      id: form.value.id,
    };
    console.log("onSubmit", val);
    await global.updateDocs(val);
  } else {
    let val = {
      collection: "produtos",
      data: form.value.data,
    };

    console.log("onSubmit", val);
    await global.saveDoc(val);
  }
}

async function duplicarProduto() {

  let val = {
    collection: "produtos",
    data: form.value.data,
  };

  console.log("onSubmit", val);
  await global.saveDoc(val);

}

function deleteProduto(id) {

  Dialog.create({
    title: "Excluir",
    message: "Tem certeza que deseja excluir esse produto?",
    cancel: true,
    persistent: true,
  })
    .onOk(async () => {
      // Sign-out successful.

      global.deleteDocs({
        id: id,
        collection: 'produtos'
      })

    })
    .onCancel(() => {
      return false
      // console.log('>>>> Cancel')
    })
    .onDismiss(() => {
      return false
      // console.log('I am triggered on both OK and Cancel')
    });
}

function open() {
  isDialogImg.value = true
}

function fechar() {
  isDialogImg.value = false
}

function selectImg(item) {
  console.log('selectImg', item, form.value.data.img)
  form.value.data.img.push(item)
}

function removeImg(item) {
  if (Array.isArray(form.value.data.img)) {

    let i = form.value.data.img.findIndex(f => f == item)
    console.log('removeImg Index:', i, 'item:', item)
    form.value.data.img.splice(i, 1);
    console.log('removeImg lista:', form.value.data.img)
  } else {
    console.log('Não é um Array:', Array.isArray(form.value.data.img))
  }

}
</script>

<style>
</style>
