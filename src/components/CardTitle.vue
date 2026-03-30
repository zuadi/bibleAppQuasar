<template>
  <div :id="props.id" :class="props.class ? props.class : 'text-bold text-h6 text-primary'">
    {{ props.title }}
  </div>
</template>

<script setup lang="ts">
// const props = defineProps({
//   id: String,
//   class: Array <string>,
//   title: {
//     type: String,
//     required: true,
// });
const props = defineProps({
  id: String,
  class: {
    type: Array<string>,
  },
  title: {
    type: String,
    required: true,
  },
});
</script>
