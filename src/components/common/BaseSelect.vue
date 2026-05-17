<template>
  <div class="relative w-full" ref="dropdownRef">
    <!-- Selected Box -->
    <div 
      @click="toggle"
      class="w-full flex items-center justify-between px-4 py-3 border rounded-xl text-sm transition-all cursor-pointer select-none font-medium"
      :class="[
        disabled ? 'bg-slate-100/50 border-slate-200 text-slate-400 cursor-not-allowed' 
        : isOpen ? 'bg-white border-teal-500 ring-2 ring-teal-500/20 text-slate-700 shadow-sm' 
        : 'bg-slate-50 border-slate-200 hover:bg-white hover:border-slate-300 text-slate-700'
      ]"
    >
      <span :class="{'text-slate-400': !selectedOption}">
        {{ selectedOption ? selectedOption.label : placeholder }}
      </span>
      <PhCaretDown 
        :size="16" 
        weight="bold" 
        class="transition-transform duration-200"
        :class="[isOpen ? 'rotate-180 text-teal-600' : 'text-slate-400', disabled ? 'opacity-50' : '']" 
      />
    </div>

    <!-- Dropdown Options -->
    <transition name="dropdown">
      <div v-if="isOpen && !disabled" 
           class="absolute z-50 left-0 right-0 bg-white/95 backdrop-blur-md border border-slate-100 rounded-xl shadow-xl shadow-slate-200/50 max-h-60 overflow-y-auto py-1.5"
           :class="placement === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'">
        <div 
          v-for="option in options" 
          :key="option.value"
          @click="selectOption(option)"
          class="px-3 py-2.5 mx-1.5 rounded-lg text-sm font-semibold cursor-pointer transition-colors flex justify-between items-center"
          :class="modelValue === option.value ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'"
        >
          <span>{{ option.label }}</span>
          <PhCheck v-if="modelValue === option.value" :size="16" weight="bold" class="text-teal-600" />
        </div>
        <div v-if="options.length === 0" class="px-4 py-4 text-sm text-slate-400 text-center font-medium">
          Tidak ada opsi
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { PhCaretDown, PhCheck } from '@phosphor-icons/vue'

const props = defineProps({
  modelValue: { type: [String, Number], default: '' },
  options: { type: Array, default: () => [] }, // array of { value, label }
  placeholder: { type: String, default: 'Pilih opsi...' },
  disabled: { type: Boolean, default: false },
  placement: { type: String, default: 'bottom' } // 'bottom' | 'top'
})

const emit = defineEmits(['update:modelValue', 'change'])

const isOpen = ref(false)
const dropdownRef = ref(null)

const selectedOption = computed(() => {
  return props.options.find(opt => opt.value === props.modelValue)
})

const toggle = () => {
  if (props.disabled) return
  isOpen.value = !isOpen.value
}

const selectOption = (option) => {
  emit('update:modelValue', option.value)
  emit('change', option.value)
  isOpen.value = false
}

const handleClickOutside = (event) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
    isOpen.value = false
  }
}

onMounted(() => document.addEventListener('click', handleClickOutside))
onUnmounted(() => document.removeEventListener('click', handleClickOutside))
</script>

<style scoped>
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px) scaleY(0.95);
}

/* Scrollbar Minimalis */
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}
::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>
