<template>
  <div :class="['bg-white rounded-4xl p-6 shadow-sm border border-gray-100', customClass]">
    <div v-if="$slots.header || title" class="flex items-center justify-between mb-4">
      <slot name="header">
        <h3 class="text-xl font-semibold text-gray-800">{{ title }}</h3>
      </slot>
      <slot name="action"></slot>
    </div>
    
    <div class="card-body">
      <slot></slot>
    </div>
    
    <div v-if="$slots.footer" class="mt-6 pt-4 border-t border-gray-100">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: ''
  },
  customClass: {
    type: String,
    default: ''
  }
})
</script>
