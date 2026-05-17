<template>
  <div class="flex flex-col space-y-1.5 w-full">
    <label v-if="label" :for="id" class="text-sm font-medium text-gray-700 ml-1">
      {{ label }} <span v-if="required" class="text-red-500">*</span>
    </label>
    <div class="relative">
      <div v-if="$slots.icon" class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
        <slot name="icon"></slot>
      </div>
      <input
        :id="id"
        :type="type"
        :value="modelValue"
        @input="$emit('update:modelValue', $event.target.value)"
        :placeholder="placeholder"
        :disabled="disabled"
        :class="[
          'block w-full rounded-2xl border-gray-200 bg-amos-light px-4 py-2.5 text-gray-900 transition-colors placeholder:text-gray-400 focus:border-amos-primary focus:bg-white focus:ring-2 focus:ring-amos-primary/20 sm:text-sm outline-none',
          $slots.icon ? 'pl-11' : '',
          $slots['action'] ? 'pr-11' : '',
          error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-2',
          disabled ? 'opacity-60 cursor-not-allowed bg-gray-100' : ''
        ]"
        v-bind="$attrs"
      />
      <div v-if="$slots['action']" class="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors">
        <slot name="action"></slot>
      </div>
    </div>
    <span v-if="error" class="text-xs text-red-500 ml-1 mt-1">{{ error }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  label: {
    type: String,
    default: ''
  },
  id: {
    type: String,
    default: () => `input-${Math.random().toString(36).substr(2, 9)}`
  },
  type: {
    type: String,
    default: 'text'
  },
  placeholder: {
    type: String,
    default: ''
  },
  required: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  },
  error: {
    type: String,
    default: ''
  }
})

defineEmits(['update:modelValue'])
</script>
