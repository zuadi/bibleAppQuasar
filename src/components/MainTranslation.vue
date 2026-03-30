<template>
  <q-card class="row">
    <q-card-section class="col-12">
      <CardTitle id="mainTranslation" title="Main Translation" />
    </q-card-section>
    <q-card-section class="q-pl-lg col-10 col-sm-6 col-md-7 col-lg-5 col-xl-3">
      <searchable-select
        style="font-size: 18px"
        popup-content-style="font-size: 18px"
        label="Main Translation"
        label-color="primary"
        autofocus
        v-model="mainTranslation"
        emit-value
        :options="props.translations"
      />
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import CardTitle from './CardTitle.vue';
import SearchableSelect from './SearchableSelect .vue';

const props = defineProps<{
  title?: string;
  translations: string[];
}>();

const mainTranslation = defineModel<string>();
</script>
