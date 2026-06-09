<template>
  <AmosModal 
    :modelValue="isOpen" 
    @update:modelValue="handleClose"
    :maxWidth="step === 1 ? 'xl' : '5xl'"
    :modalClass="step === 2 ? 'h-[85vh]' : ''"
    :closeOnOutsideClick="step === 1"
  >
    <template #header>
      <div class="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
        <div class="flex items-center gap-3">
          <div class="p-2 bg-emerald-50 border border-emerald-100 text-emerald-600 rounded-xl">
            <PhMicrosoftExcelLogo :size="24" weight="fill" />
          </div>
          <div>
            <h2 class="text-lg font-extrabold text-slate-800 tracking-tight">Import Data Pegawai</h2>
            <p class="text-slate-500 text-xs mt-0.5">
              {{ step === 1 ? 'Unggah file Excel untuk menambahkan data secara massal' : 'Review data sebelum disimpan ke database' }}
            </p>
          </div>
        </div>
        <button @click="handleClose" class="p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors">
          <PhX :size="20" weight="bold" />
        </button>
      </div>
    </template>

      <!-- STEP 1: UPLOAD -->
      <div v-if="step === 1" class="p-6 sm:p-8 space-y-6 bg-slate-50/30">
        <!-- Info Card & Download Template -->
        <div class="flex items-start gap-4 p-5 bg-teal-50/80 border border-teal-100 rounded-2xl shadow-sm">
          <PhInfo :size="24" class="text-teal-600 shrink-0 mt-0.5" weight="fill" />
          <div>
            <h4 class="text-sm font-bold text-teal-800">Gunakan Format Standar</h4>
            <p class="text-xs text-teal-700/80 mt-1 mb-4 leading-relaxed">Untuk menghindari gagal sistem, pastikan Anda mengisi data mengikuti format kolom pada template baku kami.</p>
            <button @click="downloadTemplate" class="flex items-center gap-2 px-4 py-2 bg-white border border-teal-200 text-teal-700 hover:bg-teal-600 hover:text-white hover:border-teal-600 text-xs font-bold rounded-xl transition-all shadow-sm">
              <PhDownloadSimple :size="16" weight="bold" />
              Download Format (.xlsx)
            </button>
          </div>
        </div>

        <!-- Drag & Drop Area -->
        <div 
          @dragover.prevent="isDragging = true"
          @dragleave.prevent="isDragging = false"
          @drop.prevent="handleDrop"
          class="relative w-full h-56 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center transition-all group overflow-hidden"
          :class="isDragging ? 'border-teal-500 bg-teal-50' : 'border-slate-300 bg-white hover:border-teal-400 hover:bg-slate-50'"
        >
          <div v-if="isDragging" class="absolute inset-0 opacity-10 pointer-events-none">
            <div class="w-full h-full" style="background-image: radial-gradient(circle at 2px 2px, #0d9488 1px, transparent 0); background-size: 20px 20px;"></div>
          </div>

          <input 
            type="file" 
            ref="fileInput" 
            @change="handleFileSelect" 
            accept=".xlsx, .xls"
            class="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
          >
          
          <div v-if="!selectedFile" class="text-center px-4 relative z-10 pointer-events-none">
            <div class="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border border-slate-100 group-hover:scale-110 group-hover:bg-teal-50 transition-all duration-300">
              <PhCloudArrowUp :size="32" class="text-teal-500" weight="duotone" />
            </div>
            <p class="text-sm font-bold text-slate-700">Tarik & Lepas file ke area ini</p>
            <p class="text-xs text-slate-500 mt-1">atau klik untuk menelusuri file dari komputer</p>
          </div>
          
          <div v-else class="text-center px-6 relative z-10 w-full pointer-events-none">
            <div class="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200">
              <PhMicrosoftExcelLogo :size="32" class="text-emerald-600" weight="fill" />
            </div>
            <p class="text-sm font-extrabold text-slate-800 truncate px-4">{{ selectedFile.name }}</p>
            <p class="text-xs font-medium text-slate-500 mt-1.5">{{ formatFileSize(selectedFile.size) }}</p>
            <div class="mt-4 pointer-events-auto">
              <button @click.stop="clearFile" class="text-xs text-rose-500 hover:text-white hover:bg-rose-500 border border-rose-200 hover:border-rose-500 font-bold px-4 py-1.5 bg-white rounded-lg transition-colors shadow-sm">
                Ganti File
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- STEP 2: STAGING REVIEW -->
      <div v-else-if="step === 2" class="flex flex-col flex-1 overflow-hidden bg-slate-50/50">
        <!-- Summary Stats -->
        <div class="grid grid-cols-4 gap-4 p-6 shrink-0">
          <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex items-center gap-4">
            <div class="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <PhUsers :size="24" weight="fill" />
            </div>
            <div>
              <p class="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Baris</p>
              <h3 class="text-2xl font-black text-slate-800">{{ stagingSummary.total }}</h3>
            </div>
          </div>
          <div class="bg-white border border-emerald-200 rounded-2xl p-4 shadow-sm flex items-center gap-4">
            <div class="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <PhCheckCircle :size="24" weight="fill" />
            </div>
            <div>
              <p class="text-xs font-bold text-emerald-600 uppercase tracking-wider">Data Valid</p>
              <h3 class="text-2xl font-black text-emerald-700">{{ stagingSummary.valid }}</h3>
            </div>
          </div>
          <div class="bg-white border border-rose-200 rounded-2xl p-4 shadow-sm flex items-center gap-4">
            <div class="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
              <PhWarningCircle :size="24" weight="fill" />
            </div>
            <div>
              <p class="text-xs font-bold text-rose-600 uppercase tracking-wider">Error</p>
              <h3 class="text-2xl font-black text-rose-700">{{ stagingSummary.error }}</h3>
            </div>
          </div>
          <div class="bg-white border border-amber-200 rounded-2xl p-4 shadow-sm flex items-center gap-4">
            <div class="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <PhCopy :size="24" weight="fill" />
            </div>
            <div>
              <p class="text-xs font-bold text-amber-600 uppercase tracking-wider">Duplikat</p>
              <h3 class="text-2xl font-black text-amber-700">{{ stagingSummary.duplicate }}</h3>
            </div>
          </div>
        </div>

        <!-- Table Staging -->
        <div class="flex-1 overflow-auto px-6 pb-6">
          <div class="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden h-full flex flex-col">
            <div class="overflow-x-auto flex-1">
              <table class="w-full text-left text-sm whitespace-nowrap">
                <thead class="bg-slate-50 text-slate-500 font-bold text-xs uppercase tracking-wider sticky top-0 z-10 shadow-sm">
                  <tr>
                    <th class="px-5 py-4 w-12 text-center">No</th>
                    <th class="px-5 py-4 w-24 text-center">Status</th>
                    <th class="px-5 py-4">NRP</th>
                    <th class="px-5 py-4">Nama Pegawai</th>
                    <th class="px-5 py-4">Job Site</th>
                    <th class="px-5 py-4">Posisi</th>
                    <th class="px-5 py-4">Keterangan Error</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  <tr v-for="(item, index) in stagingData" :key="index" class="hover:bg-slate-50/50" :class="{'bg-rose-50/30': item.status === 'ERROR'}">
                    <td class="px-5 py-4 text-center font-medium text-slate-400">{{ index + 1 }}</td>
                    <td class="px-5 py-4 text-center">
                      <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold"
                           :class="item.status === 'VALID' ? 'bg-emerald-100 text-emerald-700' : (item.status === 'DUPLICATE' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700')">
                        <PhCheckCircle v-if="item.status === 'VALID'" weight="fill" />
                        <PhWarningCircle v-else weight="fill" />
                        {{ item.status }}
                      </div>
                    </td>
                    <td class="px-5 py-4 font-semibold" :class="item.status === 'ERROR' && !item.nrp ? 'text-rose-500' : 'text-slate-700'">{{ item.nrp || '(Kosong)' }}</td>
                    <td class="px-5 py-4 font-semibold" :class="item.status === 'ERROR' && !item.name ? 'text-rose-500' : 'text-slate-800'">{{ item.name || '(Kosong)' }}</td>
                    <td class="px-5 py-4 text-slate-600">{{ item.jobSite || '-' }}</td>
                    <td class="px-5 py-4 text-slate-600">{{ item.position || '-' }}</td>
                    <td class="px-5 py-4 text-rose-600 font-medium text-xs">{{ item.errorMsg || '-' }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <div v-if="stagingSummary.valid === 0" class="p-4 bg-rose-50 border-t border-rose-100 text-center">
              <p class="text-sm font-bold text-rose-600">Tidak ada data yang valid untuk di-import. Silakan perbaiki file Excel Anda dan unggah ulang.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer Actions -->
      <template #footer>
        <div class="w-full flex items-center justify-between">
          <AmosButton variant="ghost" @click="handleCancel" class="font-bold">
            {{ step === 2 ? 'Batal Import' : 'Tutup' }}
          </AmosButton>
          
          <AmosButton 
            v-if="step === 1"
            variant="primary"
            @click="processStaging" 
            :disabled="!selectedFile || isProcessing"
            :loading="isProcessing"
          >
            <template #prefix v-if="!isProcessing"><PhFileSearch :size="18" weight="bold" /></template>
            {{ isProcessing ? 'Memproses File...' : 'Review Data' }}
          </AmosButton>
          
          <AmosButton 
            v-if="step === 2"
            variant="primary"
            @click="commitImport" 
            :disabled="stagingSummary.valid === 0 || isUploading"
            :loading="isUploading"
          >
            <template #prefix v-if="!isUploading"><PhUploadSimple :size="18" weight="bold" /></template>
            {{ isUploading ? 'Menyimpan...' : `Import ${stagingSummary.valid} Data Valid` }}
          </AmosButton>
        </div>
      </template>
  </AmosModal>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { 
  PhX, PhInfo, PhDownloadSimple, PhCloudArrowUp, 
  PhMicrosoftExcelLogo, PhSpinner, PhUploadSimple,
  PhUsers, PhCheckCircle, PhWarningCircle, PhCopy, PhFileSearch
} from '@phosphor-icons/vue'
import AmosModal from '../ui/AmosModal.vue'
import AmosButton from '../ui/AmosButton.vue'
import { usePegawaiStore } from '../../stores/pegawai'

const props = defineProps({
  isOpen: Boolean
})

const emit = defineEmits(['close', 'uploaded'])

const pegawaiStore = usePegawaiStore()
const router = useRouter()
const fileInput = ref(null)
const selectedFile = ref(null)
const isDragging = ref(false)
const isProcessing = ref(false)
const isUploading = ref(false)

const step = ref(1)

// Staging State
const currentBatchId = ref('')
const stagingSummary = ref({ total: 0, valid: 0, error: 0, duplicate: 0 })
const stagingData = ref([])

// Reset state when modal opens/closes
watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    step.value = 1
    clearFile()
  }
})

const handleFileSelect = (event) => {
  const file = event.target.files[0]
  if (file) validateAndSetFile(file)
}

const handleDrop = (event) => {
  isDragging.value = false
  const file = event.dataTransfer.files[0]
  if (file) validateAndSetFile(file)
}

const validateAndSetFile = (file) => {
  const validTypes = ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel']
  const validExtensions = ['.xlsx', '.xls']
  
  const isValidType = validTypes.includes(file.type) || validExtensions.some(ext => file.name.toLowerCase().endsWith(ext))
  
  if (!isValidType) {
    alert('Mohon gunakan file Excel (.xlsx atau .xls)')
    return
  }
  
  if (file.size > 5 * 1024 * 1024) {
    alert('Ukuran file maksimal 5MB')
    return
  }
  
  selectedFile.value = file
}

const clearFile = () => {
  selectedFile.value = null
  if (fileInput.value) fileInput.value.value = ''
}

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const downloadTemplate = async () => {
  try {
    await pegawaiStore.downloadTemplate()
  } catch (error) {
    alert('Gagal mengunduh template Excel.')
  }
}

// ------------------------------------
// FLOW STAGING
// ------------------------------------

const processStaging = async () => {
  if (!selectedFile.value) return
  isProcessing.value = true
  
  try {
    const data = await pegawaiStore.uploadImport(selectedFile.value)
    currentBatchId.value = data.batch_id
    
    // Save batch ID and redirect to draft page
    sessionStorage.setItem("import_batch_id", data.batch_id)
    emit('close')
    router.push("/pegawai/import-draft")
  } catch (error) {
    alert('Gagal memproses file: ' + (pegawaiStore.error || error.message))
  } finally {
    isProcessing.value = false
  }
}

const commitImport = async () => {
  if (stagingSummary.value.valid === 0 || !currentBatchId.value) return
  isUploading.value = true
  
  try {
    await pegawaiStore.commitImport(currentBatchId.value)
    alert('Berhasil menyimpan data pegawai!')
    emit('uploaded', selectedFile.value) // Kasih tau parent kalo sukses
    step.value = 1
  } catch (error) {
    alert('Gagal menyimpan data import: ' + (pegawaiStore.error || error.message))
  } finally {
    isUploading.value = false
  }
}

const handleCancel = () => {
  if (step.value === 2) {
    const confirmCancel = confirm("Apakah Anda yakin ingin membatalkan? Data staging yang sedang di-review akan dibuang.")
    if (confirmCancel) {
      step.value = 1
      clearFile()
    }
  } else {
    emit('close')
  }
}

const handleBackdropClick = () => {
  if (step.value === 2) return // cegah tutup tidak sengaja saat staging
  emit('close')
}
</script>

<style scoped>
.animate-fade-in-up {
  animation: fadeInUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

/* Scrollbar Minimalis untuk Tabel Staging */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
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
