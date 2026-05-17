<template>
  <div class="flex flex-col">
    <label class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1" :class="{'mb-1.5 text-teal-600': editMode}">
      {{ label }}
    </label>
    
    <div v-if="editMode">
      <!-- Input Mode -->
      <select v-if="type === 'select'" :value="modelValue" @input="$emit('update:modelValue', $event.target.value)" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-teal-400 focus:ring-1 focus:ring-teal-400 rounded-lg text-sm font-medium transition-all">
        <option value="">-- Pilih --</option>
        <option v-for="opt in options" :key="opt.value || opt" :value="opt.value || opt">{{ opt.label || opt }}</option>
      </select>
      
      <input v-else :type="type" :value="modelValue" @input="$emit('update:modelValue', $event.target.value)" class="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-teal-400 focus:ring-1 focus:ring-teal-400 rounded-lg text-sm font-medium transition-all" />
    </div>
    
    <div v-else>
      <!-- Read Mode -->
      <span class="text-sm font-semibold text-slate-800 break-words">{{ value || '-' }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  label: String,
  value: [String, Number],
  modelValue: [String, Number],
  editMode: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: 'text' // text, date, number, select
  },
  options: {
    type: Array,
    default: () => []
  }
})

defineEmits(['update:modelValue'])
</script>
