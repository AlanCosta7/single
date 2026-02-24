<template>
  <div v-if="currentUser" class="row justify-center relative-position">

    <div style="width: 80vw; max-width: 1200px">
      <div>
        <h1
          v-if="entidade && 'label' in entidade"
          class="text-center text-weight-bolder"
          style="width: 80vw; max-width: 400px"
        >
          {{ entidade.label }}
        </h1>
      </div>
      <div class="row items-start justify-around">
        <q-form @submit="onSubmit" @reset="onReset" v-if="form && form.data" class="q-gutter-md">

          <!-- Imagem principal -->
          <div v-if="form && 'img' in form.data">
            <div class="text-h6 q-pa-xs q-my-md rounded-borders">Imagem principal:</div>
            <q-card class="my-card bg-red" @click="getImg('1600', 'form')" style="width: 600px; height: 300px;">

              <q-img
                width="600px"
                height="300px"
                v-if="form.data.img"
                :src="form.data.img"
                alt="Banners"
                class="cursor-pointer"
              >
                <template v-slot:error>
                  <div
                    class="absolute-full flex flex-center bg-negative text-white"
                  >
                    Clique aqui para add uma imagem principal
                  </div>
                </template>
                <div class="absolute-full text-subtitle2 column flex flex-center">
                  <div><q-icon size="md" name="photo_camera" /></div>
                  <div>
                    Clique aqui para atualizar a imagem principal
                  </div>
                </div>
              </q-img>
              <q-card
                v-else
                flat
                style="width: 300px; height: 300px"
                class="flex flex-center bg-negative text-white cursor-pointer"
              >
                <div>Clique aqui para add uma imagem principal</div>
              </q-card>
            </q-card>
          </div>

          <!-- Titulo principal -->
          <div v-if="form && 'title' in form.data">
            <q-input v-model="form.data.title" outlined type="text" label="Título" />
          </div>

          <!-- Texto principal -->
          <div v-if="form && 'text' in form.data">
            <q-editor
              v-model="form.data.text"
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
                    options: ['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'code'],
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
                    options: ['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'code'],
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

          <!-- Botão principal -->
          <div v-if="form && form.data && 'btn' in form.data">
            <div class="text-h6 q-pa-xs bg-accent text-white q-my-md rounded-borders">Label do Botão:</div>
            <q-input
              v-model="form.data.btn"
              outlined
              type="text"
              label="Label do botão"
            />
          </div>

          <div v-if="form && form.data && 'link' in form.data">
            <div class="text-h6 q-pa-xs bg-accent text-white q-my-md rounded-borders">Link do Botão:</div>
            <q-input
              v-model="form.data.link"
              outlined
              type="text"
              label="Link do botão"
            />
          </div>

            <!-- Lista -->
          <div class="row items-start">

            <q-list class="col-auto q-pa-md" v-if="form && form.data && 'lista' in form.data">
              <div class="text-bold q-mb-md" v-if="entidade && 'label' in entidade">Lista de {{ entidade.label }}:</div>

              <div v-for="(item, i) in form.data.lista.sort((a, b) => Number(a.index) - Number(b.index))" :key="i" class="q-mt-md">
                <q-item
                  v-if="item"
                  class="borda bg-grey-3"
                  :class="item == selectItem ? 'bordaSecondary' : ''"
                  clickable
                  v-ripple
                  @click="setForm(item)"
                >
                  <q-item-section>
                    <q-img
                      v-if="item && 'img' in item"
                      :src="item.img"
                      width="200px"
                      spinner-color="primary"
                      spinner-size="82px"
                    />
                    <div v-if="item && 'title' in item">
                      {{ item.title }}
                    </div>
                  </q-item-section>
                </q-item>
              </div>
              <div class="q-my-md">
                <q-btn color="primary" icon="add" label="Adicionar" @click="onAdd(form.data.lista)" />
              </div>
            </q-list>

            <div class="col-8 q-gutter-md">
              <div v-if="selectItem && 'img' in selectItem" class="row items-start q-gutter-md">
                <div class="bg-grey-3" @click="getImg('600', 'selectItem')">
                  <q-img
                    width="300px"
                    v-if="selectItem.img"
                    :src="selectItem.img"
                    alt="Banners"
                    class="cursor-pointer"
                  >
                    <template v-slot:error>
                      <div
                        class="absolute-full flex flex-center bg-negative text-white"
                      >
                        Clique aqui para add uma imagem
                      </div>
                    </template>
                    <div class="absolute-full text-subtitle2 column flex flex-center">
                      <div><q-icon size="md" name="photo_camera" /></div>
                      <div>
                        Clique aqui para atualizar a imagem
                      </div>
                    </div>
                  </q-img>
                  <q-card
                    v-else
                    flat
                    style="width: 300px; height: 180px"
                    class="flex flex-center bg-negative text-white cursor-pointer"
                  >
                    <div>Clique aqui para add uma imagem</div>
                  </q-card>
                </div>
                <div class="col-md-12 q-gutter-md">
                  <div v-if="selectItem && 'title' in selectItem">
                    <q-input
                      outlined
                      v-model="selectItem.title"
                      type="text"
                      label="Título"
                    />
                  </div>

                  <div v-if="selectItem && 'text' in selectItem">
                    <q-editor
                      v-model="selectItem.text"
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
                    <q-editor
                      v-model="selectItem.text_br"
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
                            options: ['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'code'],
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

                  <!-- Botão do item da lista -->
                  <div v-if="selectItem && 'btn' in selectItem">
                    <q-input
                      v-model="selectItem.btn"
                      outlined
                      type="text"
                      label="Label do botão"
                    />
                  </div>

                  <div v-if="selectItem && 'link' in selectItem">
                    <q-input
                      v-model="selectItem.link"
                      outlined
                      type="text"
                      label="Link do botão"
                    />
                  </div>

                  <div v-if="selectItem && 'direcao' in selectItem">
                    <q-select v-model="selectItem.direcao" :options="optionsDirecao" label="direcao da sessão" outlined />
                  </div>

                  <div v-if="selectItem && 'index' in selectItem">
                    <q-input
                      outlined
                      v-model="selectItem.index"
                      type="number"
                      label="Index"
                    />
                  </div>

                </div>
                <div>
                  <q-btn color="negative" label="Excluir" @click="onRemove(form.data.lista, selectItem.index)" />
                </div>
              </div>
            </div>


          </div>

          <div class="q-my-xl">
            <q-btn label="Salvar" type="submit" color="primary" />
          </div>
        </q-form>
      </div>
    </div>
    <div class="q-py-xl"></div>
    <dialogImg :dialogImg="isDialogImg" :size="size" @fechar="fechar()" @selectImg="selectImg" :type="type" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { useGlobalStore } from "../../stores/globalStore";
import dialogImg from "./dialogImg.vue";

const global = useGlobalStore();
const props = defineProps(["form"]);

let isDialogImg = ref(false)
let size = ref('200')
let type = ref(null)
let optionsDirecao = ref([{
  label: 'Esquerda',
  value: true
},
{
  label: 'Direita',
  value: false
}])
let form = computed(() => props.form);

watch(form.value, async (newDoc, oldDoc) => {
  console.log('form', newDoc)
})

let entidade = computed(() => {
  return {
    label: form.value?.data?.label,
    collectionName: form.value?.data?.collectionName
  }
});

let selectItem = ref(null)

let currentUser = computed(() => global.currentUser);

function setForm(item) {
  selectItem.value = item
  console.log('selectItem:', selectItem.value)
}

function onReset() {
  selectItem.value = null
}

async function onSubmit() {

  if (form.value.id) {
    let val = {
      collection: entidade.value.collectionName,
      data: form.value.data,
      id: form.value.id,
    };
    console.log("onSubmit", val);
    await global.updateDocs(val);
    onReset();
  } else {
    let val = {
      collection: entidade.value.collectionName,
      data: form.value.data,
    };

    console.log("onSubmit", val);

    await global.saveDoc(val);
    onReset();
  }
}

function onAdd(lista) {
  let item = {
    img: './',
  }

  lista.forEach(el => {
    if(el && 'img' in el) {
      item.img = null
    }
    if(el && 'title' in el) {
      item.title = null
    }
    if(el && 'text' in el) {
      item.text = null
      item.text_br = null

    }
    if(el && 'index' in el) {
      item.index = null
    }
    if(el && 'btn' in el) {
      item.btn = null
    }
    if(el && 'link' in el) {
      item.link = null
    }
    if(el && 'direcao' in el) {
      item.direcao = false
    }
  });
  console.log('lista', lista)
  lista.push(item)
}

function onRemove(lista, item) {

  console.log('onRemove:', lista, item)

  let i = lista.findIndex((v) => Number(v.index) == Number(item))
  console.log('i', i)
  if(i > -1) {
    lista.splice(i, 1)
  }
  onReset()
}

function getImg(s, t) {
  type.value = t
  size.value = s
  isDialogImg.value = true
}

function fechar() {
  isDialogImg.value = false
}

function selectImg(item) {
  console.log('selectImg', item)
  switch (type.value) {
    case 'form':
      form.value.data.img = item
      break;
    case 'selectItem':
      selectItem.value.img = item
      break;
    default:
      break;
  }
  fechar()
}

onMounted(() => {
  console.log("Form:", form.value, entidade.value)
});

</script>

<style>
.bordaSecondary {
  border: solid 3px #1d79f2;
}
</style>
