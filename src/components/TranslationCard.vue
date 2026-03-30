<template>
  <q-card class="q-mb-md">
    <q-card-section>
      <CardTitle id="translations" title="Translations" />
    </q-card-section>
    <div class="row q-gutter-md q-px-md q-pb-md">
      <div class="col-12 col-sm-8 col-md-6">
        <q-input
          style="font-size: 18px"
          v-model="filter"
          dense
          clearable
          v-on:clear="filter = ''"
          debounce="300"
          placeholder="Search translations"
          ><template #prepend>
            <q-icon name="search" />
          </template>
        </q-input>
      </div>
    </div>
    <q-checkbox
      style="font-size: 18px"
      class="text-primary text-bold"
      label="Select All"
      v-model="selectAll"
    />

    <div class="row q-gutter-md q-px-md q-pt-md">
      <div class="col-12 col-sm-6" v-for="option in translationOptions" :key="option.value">
        <q-checkbox
          style="font-size: 18px"
          v-model="translations"
          :label="option.label"
          :val="option.value"
          color="primary"
        />
      </div>
    </div>
  </q-card>
</template>

<script setup lang="ts">
import CardTitle from './CardTitle.vue';
import { computed, ref, watch } from 'vue';

const selectAll = ref<boolean | undefined>();
const filter = ref<string>('');

const props = defineProps({
  options: {
    type: Array<{
      label: string;
      value: string;
    }>,
  },
  mainTranslation: {
    type: String,
    required: true,
  },
  allTranslations: {
    type: Array<string>,
    required: true,
  },
});

const translations = defineModel<string[]>('translations');

watch(selectAll, (val) => {
  if (val) {
    if (translations.value === undefined) return;

    translations.value = props.allTranslations.filter((t) => {
      return t !== props.mainTranslation;
    });
  } else if (val !== undefined) {
    translations.value = [];
  }
});

const translationOptions = computed(() => {
  const search = filter.value.toLowerCase().trim();
  return props.allTranslations
    .filter((t) => t !== props.mainTranslation)
    .filter((t) => t.toLowerCase().includes(search))
    .map((t) => ({ label: t, value: t }));
});

watch(translations, () => {
  if (translations.value === undefined) return;
  if (
    translations.value.length > 0 &&
    translationOptions.value.length != translations.value.length
  ) {
    selectAll.value = undefined;
  }
});
</script>
