<template>
  <div class="space-y-6 animate-fade-in font-sans">
    
    <!-- Statistic Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <!-- Card 1: Total -->
      <div class="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex items-center justify-between group hover:border-emerald-200 transition-all">
        <div>
          <p class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Total Pengumuman</p>
          <h3 class="text-3xl font-black text-slate-800">{{ announcements.length }}</h3>
        </div>
        <div class="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-500 transition-all">
          <MegaphoneIcon class="w-6 h-6" />
        </div>
      </div>
      
      <!-- Card 2: Active -->
      <div class="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex items-center justify-between group hover:border-emerald-200 transition-all">
        <div>
          <p class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Sedang Aktif</p>
          <h3 class="text-3xl font-black text-emerald-600">{{ activeCount }}</h3>
        </div>
        <div class="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-100 transition-all relative">
          <span class="absolute top-2 right-2 w-2.5 h-2.5 bg-emerald-400 border-2 border-white rounded-full animate-pulse"></span>
          <BoltIcon class="w-6 h-6" />
        </div>
      </div>
      
      <!-- Card 3: Expired -->
      <div class="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex items-center justify-between group hover:border-rose-200 transition-all">
        <div>
          <p class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Kedaluwarsa</p>
          <h3 class="text-3xl font-black text-slate-400">{{ expiredCount }}</h3>
        </div>
        <div class="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-rose-50 group-hover:text-rose-400 transition-all">
          <ClockIcon class="w-6 h-6" />
        </div>
      </div>
    </div>

    <!-- Layout Split Screen: Tabel Kiri, Form Kanan -->
    <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      
      <!-- Kiri: Tabel Data (Span 8) -->
      <div class="xl:col-span-8 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        
        <!-- Toolbar (Persis dengan halaman MCU/Pegawai, minus tombol Tambah karena Form selalu tampil) -->
        <div class="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/30">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100/50">
              <MegaphoneIcon class="w-5 h-5" />
            </div>
            <div>
              <h2 class="text-base font-bold text-slate-800">Daftar Pengumuman</h2>
              <p class="text-[11px] text-slate-500 font-medium">Total {{ announcements.length }} pengumuman</p>
            </div>
          </div>

          <div class="relative w-full sm:w-64">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon class="w-4 h-4 text-slate-400" />
            </div>
            <input 
              v-model="searchQuery" 
              type="text" 
              placeholder="Cari pengumuman..." 
              class="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all placeholder:text-slate-300"
            />
          </div>
        </div>

      <!-- Table Area -->
      <div class="overflow-x-auto min-h-[400px]">
        
        <!-- Loading State -->
        <div v-if="isLoading" class="flex flex-col items-center justify-center h-64 text-slate-400">
          <svg class="animate-spin h-8 w-8 text-emerald-500 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
          <p class="text-sm font-medium">Memuat data pengumuman...</p>
        </div>

        <!-- Empty State -->
        <div v-else-if="filteredAnnouncements.length === 0" class="flex flex-col items-center justify-center h-64 text-center">
          <div class="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 border border-slate-100">
            <MegaphoneIcon class="w-8 h-8 text-slate-300" />
          </div>
          <h3 class="text-base font-bold text-slate-700 mb-1">Belum Ada Pengumuman</h3>
          <p class="text-sm text-slate-500">Gunakan tombol Buat Baru untuk menerbitkan pengumuman.</p>
        </div>

        <!-- Data Table -->
        <table v-else class="w-full text-left text-sm whitespace-nowrap">
          <thead class="bg-slate-50/80 text-slate-500 font-semibold text-[10px] uppercase tracking-wider border-b border-slate-100">
            <tr>
              <th class="px-5 py-4 w-12">No</th>
              <th class="px-5 py-4">Judul Pengumuman</th>
              <th class="px-5 py-4 text-center">Masa Berlaku</th>
              <th class="px-5 py-4 text-center">Lampiran</th>
              <th class="px-5 py-4 text-center">Dibuat Oleh</th>
              <th class="px-5 py-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr 
              v-for="(item, index) in filteredAnnouncements" 
              :key="item.id" 
              class="hover:bg-emerald-50/30 transition-colors group"
              :class="getExpiryStatus(item).expired ? 'opacity-70 bg-slate-50/50' : ''"
            >
              <td class="px-5 py-4 text-[11px] text-slate-400 font-medium">{{ index + 1 }}</td>
              
              <td class="px-5 py-4">
                <div class="flex flex-col max-w-sm">
                  <span class="font-bold text-slate-800 truncate" :title="item.title">{{ item.title }}</span>
                  <span class="text-[11px] text-slate-500 mt-0.5 truncate" :title="item.content">{{ item.content }}</span>
                </div>
              </td>
              
              <td class="px-5 py-4 text-center">
                <div class="flex flex-col items-center justify-center">
                  <span 
                    class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border shadow-sm"
                    :class="getExpiryBadgeClass(item)"
                  >
                    <ClockIcon class="w-3.5 h-3.5 opacity-70" />
                    {{ getExpiryText(item) }}
                  </span>
                  <span class="text-[10px] text-slate-400 font-mono mt-1">{{ formatDate(item.created_at) }}</span>
                </div>
              </td>
              
              <td class="px-5 py-4 text-center">
                <div v-if="item.file_url" class="inline-flex items-center justify-center">
                  <a 
                    :href="item.file_url" 
                    target="_blank" 
                    class="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg text-xs font-bold transition-colors"
                  >
                    <ArrowTopRightOnSquareIcon class="w-4 h-4" />
                    Lihat File
                  </a>
                </div>
                <span v-else class="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 text-slate-500 rounded-lg text-[10px] font-semibold">
                  -
                </span>
              </td>
              
              <td class="px-5 py-4 text-center">
                <span class="text-xs font-mono font-bold text-slate-600 bg-slate-100/80 border border-slate-200/50 px-2 py-1 rounded-md">
                  {{ item.created_by || 'Admin' }}
                </span>
              </td>
              
              <td class="px-5 py-4 text-right">
                <button @click="confirmDelete(item)" class="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors tooltip" title="Hapus Pengumuman">
                  <TrashIcon class="w-5 h-5" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Kanan: Form Buat Baru (Span 4) -->
    <div class="xl:col-span-4 bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sticky top-6">
      <div class="mb-5 pb-4 border-b border-slate-100">
        <h2 class="text-base font-bold text-slate-800">Tulis Pengumuman Baru</h2>
        <p class="text-[11px] text-slate-500 mt-1">Pengumuman akan langsung dikirimkan ke aplikasi pegawai.</p>
      </div>
      
      <form @submit.prevent="saveAnnouncement" class="space-y-4">
        <div>
          <label class="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">Judul <span class="text-rose-500">*</span></label>
          <input 
            v-model="form.title" 
            type="text" 
            required 
            placeholder="Judul pengumuman..."
            class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all hover:bg-white"
          />
        </div>

        <div>
          <label class="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">Isi Pengumuman <span class="text-rose-500">*</span></label>
          <textarea 
            v-model="form.content" 
            required 
            rows="5" 
            placeholder="Tuliskan detail informasi di sini..."
            class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all hover:bg-white resize-none"
          ></textarea>
        </div>

        <div>
          <label class="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">Durasi Tayang</label>
          <BaseSelect 
            v-model="form.expiresInDays"
            :options="expiryOptions"
            placeholder="Pilih durasi tayang"
            placement="top"
          />
        </div>

        <div>
          <label class="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">Lampiran <span class="text-slate-400 normal-case font-medium">(Opsional)</span></label>
          <input 
            type="file" 
            @change="handleFileSelect"
            ref="fileInputRef"
            accept="image/*,application/pdf"
            class="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 transition-colors cursor-pointer border border-dashed border-slate-200 p-2"
          />
        </div>

        <div class="pt-4 mt-2">
          <button type="submit" :disabled="isSaving" class="w-full py-3 bg-[#37736F] hover:bg-[#295A57] text-white text-sm font-bold rounded-xl transition-all shadow-sm shadow-[#37736F]/30 disabled:opacity-70 flex items-center justify-center gap-2">
            <span v-if="!isSaving">Terbitkan Sekarang</span>
            <svg v-else class="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
          </button>
        </div>
      </form>
    </div>
  </div>

    <!-- Delete Modal -->
    <AmosModal 
      v-model="showDeleteModal" 
      title="Hapus Pengumuman" 
      maxWidth="sm"
    >
      <div class="text-center py-2">
        <div class="w-12 h-12 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-3">
          <TrashIcon class="w-6 h-6" />
        </div>
        <p class="text-sm text-slate-500">Apakah Anda yakin ingin menghapus pengumuman ini secara permanen?</p>
      </div>
      <template #footer>
        <AmosButton variant="outline" class="flex-1" @click="showDeleteModal = false">Batal</AmosButton>
        <AmosButton variant="danger" class="flex-1" @click="executeDelete">Ya, Hapus</AmosButton>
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
import BaseSelect from '../../components/common/BaseSelect.vue'
import {
  MegaphoneIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  ClockIcon,
  ArrowTopRightOnSquareIcon,
  TrashIcon,
  BoltIcon
} from '@heroicons/vue/24/outline'

const toast = useToastStore()

// State
const announcements = ref([])
const isLoading = ref(false)
const searchQuery = ref('')

const fileInputRef = ref(null)
const isSaving = ref(false)
const showDeleteModal = ref(false)
const itemToDelete = ref(null)

const form = ref({
  title: '',
  content: '',
  expiresInDays: 7,
  file: null
})

const expiryOptions = [
  { value: 0, label: 'Selamanya (Nonaktif otomatis)' },
  { value: 1, label: '1 Hari' },
  { value: 3, label: '3 Hari' },
  { value: 7, label: '7 Hari' },
  { value: 30, label: '30 Hari' }
]

// Computed
const activeCount = computed(() => announcements.value.filter(item => !getExpiryStatus(item).expired).length)
const expiredCount = computed(() => announcements.value.filter(item => getExpiryStatus(item).expired).length)

const filteredAnnouncements = computed(() => {
  if (!searchQuery.value) return announcements.value
  const query = searchQuery.value.toLowerCase()
  return announcements.value.filter(item => 
    item.title.toLowerCase().includes(query) || 
    item.content.toLowerCase().includes(query)
  )
})

// Fetch Data
const fetchData = async () => {
  isLoading.value = true
  try {
    const response = await api.get('/announcements')
    announcements.value = response.data || []
  } catch (error) {
    toast.error('Gagal memuat data pengumuman')
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchData()
})

// Handlers

const handleFileSelect = (event) => {
  const file = event.target.files[0]
  if (file) {
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Ukuran file maksimal 5MB')
      return
    }
    form.value.file = file
  }
}

const saveAnnouncement = async () => {
  if (!form.value.title.trim() || !form.value.content.trim()) return

  isSaving.value = true
  try {
    const formData = new FormData()
    formData.append('title', form.value.title)
    formData.append('content', form.value.content)
    formData.append('expires_in_days', form.value.expiresInDays)
    if (form.value.file) {
      formData.append('file', form.value.file)
    }

    await api.post('/announcements', formData)
    toast.success('Pengumuman berhasil diterbitkan')
    
    // Reset form
    form.value = { title: '', content: '', expiresInDays: 7, file: null }
    if (fileInputRef.value) fileInputRef.value.value = ''
    fetchData()
  } catch (error) {
    toast.error(error.response?.data?.error || 'Gagal menerbitkan pengumuman')
  } finally {
    isSaving.value = false
  }
}

const confirmDelete = (item) => {
  itemToDelete.value = item.id
  showDeleteModal.value = true
}

const executeDelete = async () => {
  if (!itemToDelete.value) return
  try {
    await api.delete(`/announcements/${itemToDelete.value}`)
    toast.success('Pengumuman berhasil dihapus')
    fetchData()
  } catch (error) {
    toast.error('Gagal menghapus pengumuman')
  } finally {
    showDeleteModal.value = false
    itemToDelete.value = null
  }
}

// Utils
const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

const getExpiryStatus = (item) => {
  if (!item.expires_at) return { expired: false, daysLeft: null }
  const expiry = new Date(item.expires_at).getTime()
  const now = Date.now()
  if (expiry < now) return { expired: true, daysLeft: 0 }
  
  const diffDays = Math.ceil((expiry - now) / (1000 * 60 * 60 * 24))
  return { expired: false, daysLeft: diffDays }
}

const getExpiryBadgeClass = (item) => {
  const status = getExpiryStatus(item)
  if (status.expired) return 'bg-rose-50 text-rose-600 border-rose-100/50'
  if (status.daysLeft === null) return 'bg-slate-50 text-slate-600 border-slate-200'
  if (status.daysLeft <= 3) return 'bg-amber-50 text-amber-600 border-amber-100/50'
  return 'bg-emerald-50 text-emerald-700 border-emerald-100/50'
}

const getExpiryText = (item) => {
  const status = getExpiryStatus(item)
  if (status.expired) return 'Kedaluwarsa'
  if (status.daysLeft === null) return 'Selamanya'
  return `Sisa ${status.daysLeft} Hari`
}
</script>
