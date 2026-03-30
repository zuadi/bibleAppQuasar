<template>
  <q-card class="row">
    <q-card-section class="col-12">
      <CardTitle id="options" title="Options" />
    </q-card-section>
    <q-card-section class="q-pl-lg col-12">
      <div class="row">
        <q-checkbox
          style="font-size: 18px"
          class="text-primary text-bold"
          label="Same Document"
          v-model="sameDocument"
        />
      </div>
    </q-card-section>
    <q-card-section class="q-pl-lg col-12">
      <div class="row">
        <q-select
          ref="outputRef"
          dense
          class="col-5 col-sm-3 col-md-4 col-lg-2 col-xl-2"
          style="font-size: 18px"
          label="Output"
          v-model="output"
          :rules="[(val) => !!val || 'Field is required']"
          lazy-rules="ondemand"
          :options="props.outputOptions"
          popup-content-style="font-size: 18px"
          ><template #append
            ><div class="text-red" style="font-size: 18px">*</div></template
          ></q-select
        >
      </div>
    </q-card-section>
    <q-card-section class="q-pl-lg col-12 col-sm-6 col-md-7 col-lg-7 col-xl-7">
      <q-input
        style="font-size: 18px"
        label="Sermon Title"
        v-model="sermon"
        :options="props.outputOptions"
        popup-content-style="font-size: 18px"
      />
    </q-card-section>
    <q-card-section class="q-pl-lg col-12 col-sm-6 col-md-7 col-lg-7 col-xl-7">
      <q-input
        style="font-size: 18px"
        label="Pastor Name"
        v-model="pastor"
        :options="props.outputOptions"
        popup-content-style="font-size: 18px"
      />
    </q-card-section>
  </q-card>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import CardTitle from './CardTitle.vue';
import { QSelect } from 'quasar';

const outputRef = ref<QSelect | null>(null);

const props = defineProps<{
  outputOptions: string[];
}>();

const output = defineModel<string>('output');
const sameDocument = defineModel<boolean>('sameDocument');
const sermon = defineModel<string>('sermon');
const pastor = defineModel<string>('pastor');

async function validate() {
  const results = await Promise.all([outputRef.value?.validate()]);

  // Returns true only if all fields passed validation
  return results.every((result) => result === true);
}

defineExpose({ validate });
</script>
