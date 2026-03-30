<template>
  <q-select
    ref="selectRef"
    v-model="modelValueLocal"
    :options="filteredOptions"
    :use-input="search"
    input-debounce="200"
    @filter="filterFn"
    @update:model-value="emitValue"
    v-bind="$attrs"
    ><template v-slot:append
      ><q-btn
        size="xs"
        flat
        dense
        round
        icon="search"
        :color="search ? 'primary' : 'grey'"
        @click="searchBox"
      >
      </q-btn
    ></template>
  </q-select>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { ref, watch } from 'vue';

const search = ref(false);
const selectRef = ref();

defineOptions({ inheritAttrs: false });

const props = defineProps({
  modelValue: {
    type: [String, Number, Object] as PropType<string | number | object | undefined>,
    default: null,
  },
  options: {
    type: Array as PropType<string[]>,
    required: true,
  },
});

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number | null): void;
}>();

const modelValueLocal = ref<string | number | object | null | undefined>(props.modelValue);
const filteredOptions = ref<string[]>([...(props.options || [])]);

function searchBox() {
  if (search.value) {
    selectRef.value.updateInputValue('');
  }
  search.value = !search.value;
}

watch(
  () => props.modelValue,
  (v) => (modelValueLocal.value = v),
);
watch(
  () => props.options,
  (o) => (filteredOptions.value = [...o]),
);

function filterFn(val: string, update: (fn: () => void) => void) {
  update(() => {
    if (!val) {
      filteredOptions.value = [...props.options];
      return;
    }
    const needle = val.toLowerCase();
    filteredOptions.value = props.options.filter((opt) => {
      if (typeof opt !== 'string' && typeof opt !== 'number') return false;
      return String(opt).toLowerCase().includes(needle);
    });

    // Remove duplicates by optionValue
    const seen = new Set();
    filteredOptions.value = filteredOptions.value.filter((opt) => {
      const value = opt;
      if (seen.has(value)) return false;
      seen.add(value);
      return true;
    });
  });
}

function emitValue(val: string | number | null) {
  emit('update:modelValue', val);
}
</script>
