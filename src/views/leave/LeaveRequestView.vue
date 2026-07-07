<template>
  <div class="space-y-6 animate-fade-in font-sans">
    
    <!-- Top Layout: Balance Check & Pending Requests -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      <!-- Left Column: Kalkulator Saldo (4 Cols) -->
      <div class="lg:col-span-4 flex flex-col gap-6">
        <div class="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm flex-1">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-md">
              <WalletIcon class="w-5 h-5" />
            </div>
            <div>
              <h2 class="text-base font-black text-slate-800 tracking-tight">Kalkulator Saldo</h2>
              <p class="text-[11px] text-slate-500 font-medium mt-0.5">Cek jatah cuti periodik</p>
            </div>
          </div>
          
          <div class="flex flex-col gap-3">
            <div class="relative w-full">
              <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <IdentificationIcon class="w-4 h-4 text-slate-400" />
              </div>
              <input 
                v-model="searchNrp" 
                @input="searchNrp = searchNrp.toUpperCase()"
                @keyup.enter="checkBalance(searchNrp)" 
                type="text" 
                class="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all placeholder:text-slate-400 uppercase"
                placeholder="Masukkan NRP Pegawai"
              />
            </div>
            <button 
              @click="checkBalance(searchNrp)" 
              :disabled="isCheckingBalance || !searchNrp" 
              class="w-full py-2.5 font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <template v-if="isCheckingBalance">
                <svg class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                <span>Mencari...</span>
              </template>
              <template v-else>
                <MagnifyingGlassIcon class="w-4 h-4" />
                <span>Cek Saldo Sekarang</span>
              </template>
            </button>
          </div>

          <!-- Balance Result -->
          <div v-if="checkedBalance" class="mt-6 pt-5 border-t border-slate-100 animate-in fade-in slide-in-from-top-2">
            <h3 class="text-[11px] font-black text-slate-800 mb-3 flex items-center gap-2 uppercase tracking-wider">
              <ChartBarIcon class="w-4 h-4 text-emerald-500" /> Hasil Kalkulasi
            </h3>
            
            <div class="grid grid-cols-2 gap-3">
              <div class="bg-slate-50 p-3 rounded-xl border border-slate-200/60">
                <div class="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Jatah Periode Ini</div>
                <div class="flex items-baseline gap-1">
                  <span class="text-2xl font-black text-slate-800">{{ checkedBalance.total_allowance }}</span>
                  <span class="text-[10px] font-bold text-slate-400">Hari</span>
                </div>
              </div>
              <div class="bg-emerald-50 p-3 rounded-xl border border-emerald-100">
                <div class="text-[9px] font-bold text-emerald-600/70 uppercase tracking-widest mb-1">Sisa Tersedia</div>
                <div class="flex items-baseline gap-1">
                  <span class="text-2xl font-black text-emerald-600">{{ checkedBalance.remaining_amount }}</span>
                  <span class="text-[10px] font-bold text-emerald-500">Hari</span>
                </div>
              </div>
              <div class="bg-rose-50 p-3 rounded-xl border border-rose-100">
                <div class="text-[9px] font-bold text-rose-500/70 uppercase tracking-widest mb-1">Telah Dipakai</div>
                <div class="flex items-baseline gap-1">
                  <span class="text-2xl font-black text-rose-600">{{ checkedBalance.used_amount }}</span>
                  <span class="text-[10px] font-bold text-rose-400">Hari</span>
                </div>
              </div>
              <div class="bg-amber-50 p-3 rounded-xl border border-amber-100 flex flex-col justify-center">
                <div class="text-[9px] font-bold text-amber-600/70 uppercase tracking-widest mb-1">Hangus Pada</div>
                <div class="text-xs font-bold text-amber-700">
                  {{ checkedBalance.expired_at ? formatDate(checkedBalance.expired_at) : '-' }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Menunggu Persetujuan (8 Cols) -->
      <div class="lg:col-span-8 flex flex-col">
        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex-1 flex flex-col">
          <div class="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/30 shrink-0">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100/50">
                <InboxArrowDownIcon class="w-4 h-4" />
              </div>
              <div>
                <h2 class="text-sm font-bold text-slate-800">Menunggu Persetujuan</h2>
                <p class="text-[10px] text-slate-500 font-medium">Ada {{ pendingRequests.length }} pengajuan perlu ditinjau</p>
              </div>
            </div>
          </div>

          <div class="overflow-x-auto flex-1 custom-scrollbar min-h-[250px]">
            <div v-if="isLoading" class="flex flex-col items-center justify-center h-full min-h-[200px] text-slate-400">
              <svg class="animate-spin h-6 w-6 text-emerald-500 mb-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            </div>
            
            <div v-else-if="pendingRequests.length === 0" class="flex flex-col items-center justify-center h-full min-h-[200px] text-center p-6">
              <div class="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-3 border border-slate-100">
                <CheckBadgeIcon class="w-6 h-6 text-slate-300" />
              </div>
              <h3 class="text-sm font-bold text-slate-700">Semua Bersih!</h3>
              <p class="text-[11px] text-slate-500 mt-0.5">Tidak ada antrean persetujuan.</p>
            </div>

            <table v-else class="w-full text-left text-sm whitespace-nowrap">
              <thead class="bg-slate-50/80 text-slate-500 font-semibold text-[10px] uppercase tracking-wider border-b border-slate-100 sticky top-0 backdrop-blur-md">
                <tr>
                  <th class="px-4 py-3 w-12">NRP</th>
                  <th class="px-4 py-3">Jenis</th>
                  <th class="px-4 py-3 text-center">Tanggal</th>
                  <th class="px-4 py-3 text-center">Total</th>
                  <th class="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                <tr v-for="req in pendingRequests" :key="req.id" class="hover:bg-emerald-50/30 transition-colors group">
                  <td class="px-4 py-3 font-bold text-slate-800">{{ req.employee?.nrp || req.employee_id }}</td>
                  <td class="px-4 py-3">
                    <span class="px-2 py-1 rounded text-[10px] font-bold border"
                      :class="req.leave_type === 'Periodik' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-slate-50 text-slate-700 border-slate-200'">
                      {{ req.leave_type }}
                    </span>
                  </td>
                  <td class="px-4 py-3 text-center">
                    <span class="text-xs text-slate-600 font-medium">
                      {{ formatDate(req.start_date) }} - {{ formatDate(req.end_date) }}
                    </span>
                  </td>
                  <td class="px-4 py-3 text-center font-black text-slate-700">
                    {{ req.total_days }} <span class="font-bold text-[9px] text-slate-400 uppercase">Hr</span>
                  </td>
                  <td class="px-4 py-3 text-right">
                    <button @click="reviewRequest(req)" class="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors border border-emerald-100 shadow-sm">
                      <EyeIcon class="w-3.5 h-3.5" /> Tinjau
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Layout: Riwayat Semua -->
    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div class="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100/50">
            <ClockIcon class="w-4 h-4" />
          </div>
          <div>
            <h2 class="text-sm font-bold text-slate-800">Riwayat Pengajuan Cuti</h2>
            <p class="text-[10px] text-slate-500 font-medium">Seluruh pengajuan yang telah diproses (Disetujui/Ditolak)</p>
          </div>
        </div>
        
        <!-- Simple Search for History -->
        <div class="relative w-48">
          <div class="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
            <MagnifyingGlassIcon class="w-3.5 h-3.5 text-slate-400" />
          </div>
          <input 
            v-model="searchHistoryText" 
            type="text" 
            class="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all placeholder:text-slate-300"
            placeholder="Cari ID/Jenis..."
          />
        </div>
      </div>

      <div class="overflow-x-auto min-h-[300px] max-h-[400px] custom-scrollbar">
        <table class="w-full text-left text-sm whitespace-nowrap">
          <thead class="bg-slate-50/80 text-slate-500 font-semibold text-[10px] uppercase tracking-wider border-b border-slate-100 sticky top-0 backdrop-blur-md">
            <tr>
              <th class="px-5 py-3 w-12">NRP</th>
              <th class="px-5 py-3">Jenis Cuti</th>
              <th class="px-5 py-3 text-center">Rentang Tanggal</th>
              <th class="px-5 py-3 text-center">Total</th>
              <th class="px-5 py-3 text-center">Status</th>
              <th class="px-5 py-3 text-right">Disetujui Oleh</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-for="req in filteredHistoryRequests" :key="req.id" class="hover:bg-slate-50/50 transition-colors">
              <td class="px-5 py-3 font-bold text-slate-800">{{ req.employee?.nrp || req.employee_id }}</td>
              <td class="px-5 py-3 text-slate-700 font-medium text-xs">{{ req.leave_type }}</td>
              <td class="px-5 py-3 text-center text-slate-600 font-medium text-xs">
                {{ formatDate(req.start_date) }} - {{ formatDate(req.end_date) }}
              </td>
              <td class="px-5 py-3 text-center font-bold text-slate-700 text-xs">
                {{ req.total_days }} Hari
              </td>
              <td class="px-5 py-3 text-center">
                <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold border"
                  :class="req.status === 'approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'">
                  <CheckCircleIcon v-if="req.status === 'approved'" class="w-3 h-3" />
                  <XCircleIcon v-else class="w-3 h-3" />
                  {{ req.status === 'approved' ? 'Disetujui' : 'Ditolak' }}
                </span>
              </td>
              <td class="px-5 py-3 text-right text-xs text-slate-400">
                Admin #{{ req.approved_by_id || '-' }}
              </td>
            </tr>
            <tr v-if="filteredHistoryRequests.length === 0">
              <td colspan="6" class="px-5 py-8 text-center text-slate-400 font-medium text-xs">Tidak ada riwayat ditemukan.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Review & Process Modal (Compact Design) -->
    <AmosModal 
      v-model="showReviewModal" 
      title="Tinjau Pengajuan Cuti" 
      maxWidth="xl"
    >
      <div v-if="activeReviewRequest" class="space-y-5">
        <!-- Request Summary -->
        <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 flex gap-4 items-center">
          <div class="w-12 h-12 bg-white rounded-xl border border-slate-200 flex flex-col items-center justify-center shrink-0 shadow-sm">
            <span class="text-[9px] font-bold text-slate-400 uppercase">Durasi</span>
            <span class="text-base font-black text-emerald-600">{{ activeReviewRequest.total_days }}</span>
          </div>
          <div class="flex-1">
            <h4 class="text-sm font-bold text-slate-800 flex items-center gap-2">
              Pengajuan Cuti {{ activeReviewRequest.leave_type }}
              <span class="text-[10px] bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded font-mono">NRP: {{ activeReviewRequest.employee?.nrp || activeReviewRequest.employee_id }}</span>
            </h4>
            <p class="text-xs font-medium text-slate-500 mt-1">
              <CalendarIcon class="w-3.5 h-3.5 inline-block -mt-0.5 mr-1" />
              {{ formatDate(activeReviewRequest.start_date) }} - {{ formatDate(activeReviewRequest.end_date) }}
            </p>
          </div>
        </div>
        
        <div class="bg-slate-50/50 p-3 rounded-lg border border-slate-100">
          <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Alasan Pengajuan</span>
          <p class="text-xs text-slate-700 italic">"{{ activeReviewRequest.reason || 'Tidak ada alasan' }}"</p>
        </div>

        <!-- Live Balance Check inside Modal -->
        <div>
          <h4 class="text-[11px] font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <WalletIcon class="w-4 h-4 text-emerald-500" /> Cek Saldo Pegawai Ini
          </h4>
          <div v-if="isCheckingModalBalance" class="text-center py-4 bg-slate-50 rounded-lg text-slate-400 text-xs font-medium animate-pulse border border-slate-100">
            Menghitung saldo otomatis...
          </div>
          <div v-else-if="modalBalance" class="grid grid-cols-3 gap-3">
            <div class="bg-slate-50 rounded-lg p-2.5 border border-slate-200/50 shadow-sm">
              <div class="text-[9px] text-slate-500 font-bold mb-0.5">Total Jatah</div>
              <div class="text-base font-black text-slate-800">{{ modalBalance.total_allowance }}</div>
            </div>
            <div class="bg-emerald-50 rounded-lg p-2.5 border border-emerald-100 shadow-sm relative overflow-hidden">
              <div class="absolute right-0 top-0 w-12 h-12 bg-emerald-200/30 rounded-full blur-xl -mr-5 -mt-5"></div>
              <div class="text-[9px] text-emerald-600/80 font-bold mb-0.5 relative">Sisa Saldo</div>
              <div class="text-base font-black text-emerald-600 relative">{{ modalBalance.remaining_amount }}</div>
            </div>
            <div class="bg-amber-50 rounded-lg p-2.5 border border-amber-100 shadow-sm">
              <div class="text-[9px] text-amber-600/80 font-bold mb-0.5">Hangus Pada</div>
              <div class="text-[11px] font-bold text-amber-700 mt-1">{{ modalBalance.expired_at ? formatDate(modalBalance.expired_at) : '-' }}</div>
            </div>
          </div>
          <p v-if="modalBalance && modalBalance.remaining_amount < activeReviewRequest.total_days && activeReviewRequest.leave_type === 'Periodik'" class="text-xs font-bold text-rose-500 mt-2 bg-rose-50 p-2 rounded-lg flex items-center gap-2 border border-rose-100">
            <ExclamationTriangleIcon class="w-4 h-4" /> Peringatan: Saldo tidak mencukupi untuk durasi cuti!
          </p>
        </div>

        <!-- HR Notes -->
        <div>
          <h4 class="text-[11px] font-bold text-slate-800 uppercase tracking-wider mb-2">Keputusan HR</h4>
          <textarea 
            v-model="processNotes" 
            rows="2" 
            class="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 bg-slate-50 hover:bg-white transition-colors placeholder:text-slate-300"
            placeholder="Tuliskan catatan opsional (misal: Disetujui, harap lapor SPV)..."></textarea>
        </div>
      </div>

      <!-- Action Buttons -->
      <template #footer>
        <div class="flex gap-3 w-full">
          <AmosButton variant="danger" class="flex-1" @click="executeProcessLeave('rejected')" :disabled="isProcessing">
            Tolak
          </AmosButton>
          <AmosButton variant="primary" class="flex-1" @click="executeProcessLeave('approved')" :disabled="isProcessing">
            Setujui & Proses
          </AmosButton>
        </div>
      </template>
    </AmosModal>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import api from '../../api/axios'
import { useToastStore } from '../../stores/toast'
import AmosModal from '../../components/ui/AmosModal.vue'
import AmosButton from '../../components/ui/AmosButton.vue'
import {
  ClockIcon,
  WalletIcon,
  InboxArrowDownIcon,
  CheckBadgeIcon,
  CalendarIcon,
  CheckCircleIcon,
  XCircleIcon,
  IdentificationIcon,
  MagnifyingGlassIcon,
  ChartBarIcon,
  ExclamationTriangleIcon,
  EyeIcon
} from '@heroicons/vue/24/outline'

const toast = useToastStore()

const isLoading = ref(false)
const allRequests = ref([])

const searchNrp = ref('')
const isCheckingBalance = ref(false)
const checkedBalance = ref(null)

const searchHistoryText = ref('')

// Modal State
const showReviewModal = ref(false)
const activeReviewRequest = ref(null)
const processNotes = ref('')
const isProcessing = ref(false)
const isCheckingModalBalance = ref(false)
const modalBalance = ref(null)

const pendingRequests = computed(() => {
  return allRequests.value.filter(r => r.status === 'pending')
})

const historyRequests = computed(() => {
  return allRequests.value.filter(r => r.status !== 'pending')
})

const filteredHistoryRequests = computed(() => {
  if (!searchHistoryText.value) return historyRequests.value
  const q = searchHistoryText.value.toLowerCase()
  return historyRequests.value.filter(r => 
    (r.employee?.nrp || '').toLowerCase().includes(q) || 
    r.leave_type.toLowerCase().includes(q)
  )
})

const fetchRequests = async () => {
  isLoading.value = true
  try {
    const res = await api.get('/leaves')
    allRequests.value = res.data || []
  } catch (error) {
    console.error('Failed to fetch leaves:', error)
  } finally {
    isLoading.value = false
  }
}

const reviewRequest = async (req) => {
  activeReviewRequest.value = req
  processNotes.value = ''
  showReviewModal.value = true
  
  // Load balance for this employee specifically inside the modal
  isCheckingModalBalance.value = true
  modalBalance.value = null
  try {
    const res = await api.get(`/leaves/balances?employee_id=${req.employee_id}`)
    modalBalance.value = res.data
  } catch (error) {
    console.error('Error loading balance', error)
  } finally {
    isCheckingModalBalance.value = false
  }
}

const executeProcessLeave = async (statusAction) => {
  if (!activeReviewRequest.value) return
  
  isProcessing.value = true
  try {
    await api.patch(`/leaves/${activeReviewRequest.value.id}/process`, {
      status: statusAction,
      notes: processNotes.value
    })
    toast.success(`Pengajuan berhasil ${statusAction === 'approved' ? 'disetujui' : 'ditolak'}`)
    showReviewModal.value = false
    await fetchRequests()
  } catch (error) {
    toast.error(error.response?.data?.error || 'Gagal memproses pengajuan')
  } finally {
    isProcessing.value = false
  }
}

const checkBalance = async (nrpVal) => {
  if (!nrpVal) return toast.error('Masukkan NRP Pegawai terlebih dahulu')
  
  isCheckingBalance.value = true
  checkedBalance.value = null
  try {
    const res = await api.get(`/leaves/balances?nrp=${nrpVal.toUpperCase()}`)
    checkedBalance.value = res.data
    toast.success('Saldo berhasil dimuat')
  } catch (error) {
    toast.error(error.response?.data?.error || 'Gagal memuat saldo')
  } finally {
    isCheckingBalance.value = false
  }
}

const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  const d = new Date(dateStr)
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

onMounted(() => {
  fetchRequests()
})
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: #cbd5e1;
  border-radius: 10px;
}
.custom-scrollbar:hover::-webkit-scrollbar-thumb {
  background-color: #94a3b8;
}
</style>
