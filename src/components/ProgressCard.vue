<template>
  <q-dialog ref="dialog" class="q-pa-md">
    <div class="text-h6">Processing: {{ (progress * 100).toFixed(2) }}%</div>
    <q-linear-progress :value="progress" color="primary" class="q-mt-sm" />
  </q-dialog>
</template>

<script setup lang="ts">
import { QDialog } from 'quasar';
import { ref, onUnmounted } from 'vue';
const dialog = ref<QDialog>();
const progress = ref(0);

// 1. Define the type explicitly
let eventSource: EventSource | null = null;

const open = () => {
  dialog.value?.show();
  eventSource = new EventSource('http://localhost:4444/v1/progress');

  eventSource.onmessage = (event) => {
    const val = parseFloat(event.data);
    if (!isNaN(val)) {
      progress.value = val / 100;
    }
    if (progress.value >= 1) {
      setTimeout(() => {
        close();
      }, 500);
    }
  };

  eventSource.onerror = () => {
    close();
  };
};

onUnmounted(() => {
  close();
});

const close = () => {
  if (eventSource) {
    eventSource.close();
  }
  dialog.value?.hide();
  progress.value = 0;
};

defineExpose({ open, close });
</script>
