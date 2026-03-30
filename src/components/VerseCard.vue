<template>
  <q-card class="row">
    <q-card-section class="col-12">
      <card-title id="verses" title="Verses" />
    </q-card-section>
    <q-card-section class="q-pl-lg col-12 col-sm-6 col-md-8 col-lg-7 col-xl-6">
      <q-input
        ref="verseRef"
        style="font-size: 18px"
        input-style="min-height:100px"
        filled
        autogrow
        :rules="[(val) => !!val || 'Field is required']"
        lazy-rules="ondemand"
        type="textarea"
        placeholder="Add Bibleverse like:
John 3.16
1. Thes 3.3-15
Gen 1.1-3, 23.1-5"
        v-model="verses"
        ><template #append><div class="text-red" style="font-size: 20px">*</div></template></q-input
      >
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import { QInput } from 'quasar';
import CardTitle from './CardTitle.vue';
import { ref } from 'vue';
const verseRef = ref<QInput | null>(null);

const verses = defineModel<string>();

async function validate() {
  const results = await Promise.all([verseRef.value?.validate()]);

  // Returns true only if all fields passed validation
  return results.every((result) => result === true);
}

defineExpose({ validate });
</script>
