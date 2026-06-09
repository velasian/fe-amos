<template>
  <transition name="modal-fade">
    <div v-if="modelValue" class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm" @click.self="closeOnOutsideClick && close()">
      <div 
        class="bg-white rounded-2xl shadow-xl w-full animate-fade-in-up flex flex-col"
        :class="[maxWidthClass, modalClass, overflowVisible ? 'overflow-visible' : 'overflow-hidden']"
      >
        <slot name="header">
          <div class="p-6 border-b border-slate-100 flex items-center justify-between shrink-0">
            <h3 class="text-lg font-bold text-slate-800">{{ title }}</h3>
            <button @click="close" class="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-lg hover:bg-slate-100">
              <PhX :size="20" weight="bold" />
            </button>
          </div>
        </slot>
        
        <div class="p-6 flex-1" :class="overflowVisible ? 'overflow-visible' : 'overflow-y-auto'">
          <slot></slot>
        </div>

        <div v-if="$slots.footer" class="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3 shrink-0">
          <slot name="footer"></slot>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { computed } from 'vue'
import { PhX } from '@phosphor-icons/vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  title: {
    type: String,
    default: 'Modal Title'
  },
  maxWidth: {
    type: String,
    default: 'md' // sm, md, lg, xl, 2xl, 5xl
  },
  modalClass: {
    type: String,
    default: ''
  },
  closeOnOutsideClick: {
    type: Boolean,
    default: true
  },
  overflowVisible: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'close'])

const close = () => {
  emit('update:modelValue', false)
  emit('close')
}

const maxWidthClass = computed(() => {
  const map = {
    'sm': 'max-w-sm',
    'md': 'max-w-md',
    'lg': 'max-w-lg',
    'xl': 'max-w-xl',
    '2xl': 'max-w-2xl',
    '3xl': 'max-w-3xl',
    '4xl': 'max-w-4xl',
    '5xl': 'max-w-5xl',
    'full': 'max-w-full m-4',
  }
  return map[props.maxWidth] || 'max-w-md'
})
</script>

<style scoped>
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.animate-fade-in-up {
  animation: fadeInUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(15px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
</style>
