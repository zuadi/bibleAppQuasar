<template>
  <q-btn
    style="font-size: 18px"
    color="primary"
    no-caps
    icon="send"
    label="Translate"
    class="floating-btn"
    @click="emit('translate')"
  />
</template>

<script setup lang="ts">
const emit = defineEmits(['translate']);
</script>

<style scoped>
.floating-btn {
  position: fixed;
  bottom: 24px; /* distance from bottom */
  right: 24px; /* distance from right */
  z-index: 1000; /* stay on top */
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2); /* optional nice shadow */
}
.select-narrow {
  max-width: 320px;
}
</style>
