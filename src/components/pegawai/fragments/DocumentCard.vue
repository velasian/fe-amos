<template>
  <div 
    class="relative bg-white border border-slate-200 rounded-2xl p-4 flex flex-col hover:border-teal-400 hover:shadow-lg transition-all group overflow-hidden h-44"
    :class="{ 'border-teal-500 ring-2 ring-teal-200 bg-teal-50/30': isDragging }"
    @dragover.prevent="isDragging = true"
    @dragenter.prevent="isDragging = true"
    @dragleave.prevent="isDragging = false"
    @drop.prevent="handleDrop"
  >
    <!-- Background Decor -->
    <div class="absolute -right-6 -bottom-6 opacity-5 pointer-events-none transition-transform group-hover:scale-110 z-0">
      <PhFileText :size="100" weight="fill" />
    </div>

    <!-- Header -->
    <div class="flex items-start justify-between mb-3 relative z-10 pointer-events-none">
      <!-- Thumbnail for Images or Icon for Others -->
      <div v-if="hasImagePreview" class="w-12 h-12 rounded-xl overflow-hidden shadow-sm border border-slate-200 shrink-0">
        <img :src="doc.public_url" class="w-full h-full object-cover" alt="Thumbnail" />
      </div>
      <div v-else class="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" :class="statusConfig.bgClass">
        <component :is="statusConfig.icon" :size="24" :weight="statusConfig.iconWeight" :class="statusConfig.iconClass" />
      </div>
      
      <!-- Actions -->
      <div v-if="status !== 'empty'" class="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-auto">
        <button @click="$emit('view')" class="p-2 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors" title="Lihat">
          <PhEye :size="18" weight="bold" />
        </button>
        <button @click="$emit('download')" class="p-2 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors" title="Unduh">
          <PhDownloadSimple :size="18" weight="bold" />
        </button>
      </div>
    </div>

    <!-- Info -->
    <div class="relative z-10 mt-auto pointer-events-none">
      <span class="text-[10px] font-black text-slate-400 tracking-widest mb-1 block">{{ short }}</span>
      <h4 class="text-sm font-bold text-slate-800 leading-tight mb-2 line-clamp-2" :title="title">{{ title }}</h4>
      
      <div class="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
        <span class="text-xs font-bold px-2.5 py-1 rounded-md" :class="statusConfig.badgeClass">
          {{ statusConfig.label }}
        </span>
        <span v-if="date" class="text-[10px] font-medium text-slate-400">{{ date }}</span>
      </div>
    </div>

    <!-- Empty State Overlay Action / Drag Target -->
    <div 
      v-if="status === 'empty' || isDragging" 
      class="absolute inset-0 bg-white/80 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-all z-20 cursor-pointer"
      :class="{ 'opacity-100 bg-teal-50/90 backdrop-blur-sm border-2 border-dashed border-teal-400': isDragging }"
      @click="triggerFileInput"
    >
      <div v-if="isDragging" class="flex flex-col items-center animate-bounce">
        <PhUploadSimple :size="28" weight="bold" class="text-teal-600 mb-2" />
        <span class="text-xs font-bold text-teal-800">Lepaskan file di sini</span>
      </div>
      <div v-else class="flex flex-col items-center">
        <button class="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-lg shadow-sm hover:bg-slate-800 transition-colors pointer-events-none">
          <PhUploadSimple :size="14" weight="bold" /> Unggah Berkas
        </button>
        <span class="text-[10px] font-medium text-slate-500 mt-2">atau seret & lepas file</span>
      </div>
    </div>

    <!-- Hidden File Input -->
    <input 
      type="file" 
      ref="fileInput" 
      class="hidden" 
      accept=".pdf,.jpg,.jpeg,.png"
      @change="handleFileSelect"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { 
  PhFileText, PhEye, PhDownloadSimple, PhUploadSimple,
  PhCheckCircle, PhWarningCircle, PhClock, PhFileDashed
} from '@phosphor-icons/vue'

const props = defineProps({
  title: String,
  short: String,
  status: {
    type: String,
    default: 'empty', // verified, pending, expired, empty
  },
  date: String,
  doc: {
    type: Object,
    default: null
  }
})

const hasImagePreview = computed(() => {
  if (!props.doc || !props.doc.public_url) return false;
  const t = props.doc.file_type;
  return t === '.jpg' || t === '.jpeg' || t === '.png' || t === '.webp';
})

const emit = defineEmits(['upload', 'view', 'download'])

const isDragging = ref(false)
const fileInput = ref(null)

const triggerFileInput = () => {
  fileInput.value?.click()
}

const processFile = (file) => {
  if (!file) return
  // Bisa tambahkan validasi tipe atau ukuran di sini
  emit('upload', { file, docType: props.short })
}

const handleDrop = (e) => {
  isDragging.value = false
  const files = e.dataTransfer?.files
  if (files && files.length > 0) {
    processFile(files[0])
  }
}

const handleFileSelect = (e) => {
  const files = e.target.files
  if (files && files.length > 0) {
    processFile(files[0])
  }
  // Reset input value so same file can be uploaded again if needed
  if (fileInput.value) fileInput.value.value = ''
}

const statusConfig = computed(() => {
  switch(props.status) {
    case 'verified':
      return {
        label: 'Diupload',
        icon: PhCheckCircle,
        iconWeight: 'fill',
        bgClass: 'bg-teal-50 border border-teal-100',
        iconClass: 'text-teal-500',
        badgeClass: 'bg-teal-50 text-teal-700'
      }
    case 'pending':
      return {
        label: 'Menunggu',
        icon: PhClock,
        iconWeight: 'fill',
        bgClass: 'bg-amber-50 border border-amber-100',
        iconClass: 'text-amber-500',
        badgeClass: 'bg-amber-50 text-amber-700'
      }
    case 'expired':
      return {
        label: 'Kedaluwarsa',
        icon: PhWarningCircle,
        iconWeight: 'fill',
        bgClass: 'bg-rose-50 border border-rose-100',
        iconClass: 'text-rose-500',
        badgeClass: 'bg-rose-50 text-rose-700'
      }
    default: // empty
      return {
        label: 'Kosong',
        icon: PhFileDashed,
        iconWeight: 'duotone',
        bgClass: 'bg-slate-50 border border-slate-100',
        iconClass: 'text-slate-400',
        badgeClass: 'bg-slate-100 text-slate-500'
      }
  }
})
</script>
