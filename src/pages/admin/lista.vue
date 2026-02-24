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
        <q-form @submit="onSubmit" v-if="form && form.data" class="q-gutter-md full-width">

          <!-- email -->
          <div v-if="form && 'email' in form.data">
            <q-input v-model="form.data.email" outlined type="text" label="Email" />
          </div>

          <!-- phone -->
          <div v-if="form && 'phone' in form.data">
            <q-input v-model="form.data.phone" outlined type="text" label="Phone" />
          </div>

          <!-- facebook -->
          <div v-if="form && 'facebook' in form.data">
            <q-input v-model="form.data.facebook" outlined type="text" label="Facebook" />
          </div>

          <!-- instagram -->
          <div v-if="form && 'instagram' in form.data">
            <q-input v-model="form.data.instagram" outlined type="text" label="Instagram" />
          </div>

          <!-- address -->
          <div v-if="form && 'address' in form.data">
            <q-input v-model="form.data.address" outlined type="text" label="Address" />
          </div>

          <div>
            <q-btn label="Save" type="submit" color="primary"/>
          </div>
        </q-form>

      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useGlobalStore } from "../../stores/globalStore";

const props = defineProps(["form"]);
const global = useGlobalStore();

let form = computed(() => props.form);
let currentUser = computed(() => global.currentUser);

let entidade = computed(() => {
  return {
    label: form.value?.data?.label,
    collectionName: form.value?.data?.collectionName
  }
});

async function onSubmit() {

  if (form.value.id) {
    let val = {
      collection: 'footer',
      data: form.value.data,
      id: form.value.id,
    };
    console.log("onSubmit", val);
    await global.updateDocs(val);
  } else {
    let val = {
      collection: 'footer',
      data: form.value.data,
    };

    console.log("onSubmit", val);
    await global.saveDoc(val);
  }
}

</script>

<style>

</style>
