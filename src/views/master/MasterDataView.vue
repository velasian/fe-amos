<template>
  <div class="space-y-6 animate-fade-in">
    <!-- Premium Header Banner -->
    <div class="bg-gradient-to-r from-teal-50/80 via-white to-white border border-teal-100 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm relative overflow-hidden group">
      <!-- Decorative background glow -->
      <div class="absolute -left-10 -top-10 w-32 h-32 bg-teal-400/20 blur-3xl rounded-full pointer-events-none group-hover:bg-teal-400/30 transition-colors duration-700"></div>
      
      <div class="flex items-center gap-4 relative z-10">
        <div class="w-12 h-12 bg-white rounded-xl shadow-sm border border-teal-50 flex items-center justify-center text-teal-600 shrink-0 group-hover:scale-105 group-hover:shadow-md transition-all duration-300">
          <PhDatabase :size="24" weight="duotone" />
        </div>
        <div>
          <h2 class="text-base font-bold text-slate-800">Manajemen Referensi</h2>
          <p class="text-slate-500 text-sm mt-0.5">Kelola data inti seperti Departemen, Jabatan, Lokasi, dan Kontrak.</p>
        </div>
      </div>
      
      <!-- Tombol Tambah Data -->
      <div class="relative z-10 shrink-0 w-full sm:w-auto">
        <AmosButton @click="openFormModal(null)" class="w-full sm:w-auto shadow-sm hover:shadow-teal-500/20 transition-all hover:-translate-y-0.5">
          <template #icon>
            <PhPlus :size="18" weight="bold" />
          </template>
          Tambah {{ activeTabLabel }}
        </AmosButton>
      </div>
    </div>

    <!-- Tabs Navigation -->
    <div class="flex overflow-x-auto hide-scrollbar border-b border-slate-200">
      <button 
        v-for="tab in tabs" 
        :key="tab.id"
        @click="currentTab = tab.id"
        class="px-6 py-3.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap flex items-center gap-2"
        :class="currentTab === tab.id ? 'border-teal-600 text-teal-700' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'"
      >
        <component :is="tab.icon" :size="18" :weight="currentTab === tab.id ? 'fill' : 'regular'" />
        {{ tab.label }}
      </button>
    </div>

    <!-- Search & Filter Area -->
    <div class="flex flex-col sm:flex-row justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
      <div class="relative w-full sm:w-80 group">
        <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
          <PhMagnifyingGlass class="text-slate-400 group-focus-within:text-teal-500 transition-colors" :size="18" />
        </div>
        <input 
          type="text" 
          v-model="searchQuery"
          :placeholder="`Cari ${activeTabLabel.toLowerCase()}...`" 
          class="w-full pl-10 pr-4 py-2 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all placeholder:text-slate-400"
        >
      </div>
    </div>

    <!-- Table Section -->
    <AmosTable
      :columns="tableColumns"
      :data="filteredData"
      :loading="masterStore.loading"
    >
      <template #cell-name="{ value }">
        <span class="font-semibold text-slate-700">{{ value }}</span>
      </template>
      <template #cell-department_name="{ row }">
        <span class="text-sm font-medium text-slate-600 bg-slate-100 px-2 py-1 rounded-md">{{ row.department?.name || '-' }}</span>
      </template>
      <template #cell-coordinates="{ row }">
        <div class="flex flex-col text-xs text-slate-500">
          <span>Lat: <span class="font-medium text-slate-700">{{ row.latitude || 0 }}</span></span>
          <span>Lon: <span class="font-medium text-slate-700">{{ row.longitude || 0 }}</span></span>
          <span class="mt-0.5 text-teal-600 bg-teal-50 w-max px-1.5 rounded">Radius: {{ row.radius_meters || 100 }}m</span>
        </div>
      </template>
      <template #cell-actions="{ row }">
        <div class="flex items-center gap-2">
          <!-- Tombol Edit -->
          <button @click="openFormModal(row)" class="p-1.5 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors tooltip-target" title="Edit">
            <PhPencilSimple :size="18" weight="duotone" />
          </button>
          <!-- Tombol Hapus -->
          <button @click="confirmDelete(row)" class="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors tooltip-target" title="Hapus">
            <PhTrash :size="18" weight="duotone" />
          </button>
        </div>
      </template>
    </AmosTable>

    <!-- Modal Form (Tambah/Edit) -->
    <AmosModal 
      v-model="showFormModal" 
      :title="isEditMode ? `Edit ${activeTabLabel}` : `Tambah ${activeTabLabel}`"
      :maxWidth="currentTab === 'job_site' ? '5xl' : 'md'"
    >
      <div :class="currentTab === 'job_site' ? 'grid grid-cols-1 lg:grid-cols-5 gap-8 items-start' : 'space-y-4'">
        
        <!-- Peta (Kiri, Khusus Lokasi Site) -->
        <div v-if="currentTab === 'job_site'" class="lg:col-span-3 flex flex-col gap-2 h-full">
          <label class="text-sm font-semibold text-slate-700">Pilih Area Geofence</label>
          <MapSelector 
            v-model:lat="formData.latitude"
            v-model:lng="formData.longitude"
            v-model:radius="formData.radius_meters"
          />
        </div>

        <!-- Form Data (Kanan atau Penuh) -->
        <div class="space-y-4 flex flex-col" :class="currentTab === 'job_site' ? 'lg:col-span-2' : ''">
          <!-- Input: Nama -->
          <AmosInput 
            id="name"
            v-model="formData.name"
            :label="`Nama ${activeTabLabel}`"
            :placeholder="`Masukkan nama ${activeTabLabel.toLowerCase()}...`"
            required
          />
          <!-- Input: Departemen (Khusus Jabatan) -->
          <div v-if="currentTab === 'position'" class="flex flex-col gap-1.5">
            <label class="text-sm font-semibold text-slate-700">Departemen <span class="text-rose-500">*</span></label>
            <BaseSelect 
              v-model="formData.department_id"
              :options="departmentOptions"
              placeholder="Pilih Departemen"
            />
          </div>

          <!-- Input Geofencing Form -->
          <div v-if="currentTab === 'job_site'" class="grid grid-cols-2 gap-4">
            <AmosInput 
              id="latitude"
              type="number"
              step="any"
              v-model="formData.latitude"
              label="Latitude"
              placeholder="-2.9228"
            />
            <AmosInput 
              id="longitude"
              type="number"
              step="any"
              v-model="formData.longitude"
              label="Longitude"
              placeholder="115.1432"
            />
            <div class="col-span-2 flex flex-col gap-2 mt-2">
              <div class="flex items-center justify-between">
                <label class="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  Radius Geofence
                  <span class="text-xs font-bold px-2.5 py-0.5 bg-teal-50 text-teal-700 rounded-full border border-teal-100">
                    {{ formData.radius_meters }} Meter
                  </span>
                </label>
              </div>
              <input 
                type="range" 
                min="10" 
                max="1000" 
                v-model.number="formData.radius_meters"
                class="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600 outline-none"
              >
              <div class="flex justify-between text-xs font-medium text-slate-400">
                <span>10m</span>
                <span>1000m</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <template #footer>
        <AmosButton variant="secondary" @click="showFormModal = false">Batal</AmosButton>
        <AmosButton @click="handleSave" :disabled="masterStore.loading">
          <template #icon>
            <PhFloppyDisk :size="18" weight="bold" />
          </template>
          {{ masterStore.loading ? 'Menyimpan...' : 'Simpan Data' }}
        </AmosButton>
      </template>
    </AmosModal>

    <!-- Modal Konfirmasi Hapus -->
    <AmosModal 
      v-model="showDeleteModal" 
      title="Konfirmasi Hapus" 
      maxWidth="sm"
    >
      <div class="text-center">
        <div class="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <PhWarningCircle :size="32" weight="fill" />
        </div>
        <h3 class="text-xl font-bold text-slate-800 mb-2">Hapus {{ activeTabLabel }}?</h3>
        <p class="text-sm text-slate-500 mb-6">
          Apakah Anda yakin ingin menghapus data <strong>{{ itemToDelete?.name }}</strong>? Tindakan ini tidak dapat dibatalkan.
        </p>
      </div>
      <template #footer>
        <AmosButton variant="secondary" class="flex-1" @click="showDeleteModal = false">Batal</AmosButton>
        <AmosButton variant="danger" class="flex-1" @click="executeDelete" :disabled="masterStore.loading">
          {{ masterStore.loading ? 'Menghapus...' : 'Ya, Hapus' }}
        </AmosButton>
      </template>
    </AmosModal>

  </div>
</template>

<script setup>
import { ref, computed, reactive, onMounted } from 'vue'
import AmosButton from '../../components/ui/AmosButton.vue'
import AmosInput from '../../components/ui/AmosInput.vue'
import AmosModal from '../../components/ui/AmosModal.vue'
import AmosTable from '../../components/ui/AmosTable.vue'
import BaseSelect from '../../components/common/BaseSelect.vue'
import MapSelector from '../../components/common/MapSelector.vue'
import { useToastStore } from '../../stores/toast'
import { useMasterStore } from '../../stores/master'
import {
  PhPlus,
  PhMagnifyingGlass,
  PhPencilSimple,
  PhTrash,
  PhWarningCircle,
  PhFloppyDisk,
  PhBuildings,
  PhBriefcase,
  PhMapPinLine,
  PhFileText,
  PhDatabase
} from '@phosphor-icons/vue'

const toast = useToastStore()
const masterStore = useMasterStore()

// Ambil data saat komponen di-mount
onMounted(async () => {
  await masterStore.fetchAllMasterData()
})

// Tab Navigation
const tabs = [
  { id: 'department', label: 'Departemen', icon: PhBuildings },
  { id: 'position', label: 'Jabatan', icon: PhBriefcase },
  { id: 'job_site', label: 'Lokasi Site', icon: PhMapPinLine },
  { id: 'contract_type', label: 'Tipe Kontrak', icon: PhFileText }
]
const currentTab = ref('department')

// Computed untuk mendapatkan nama label yang sedang aktif (contoh: "Departemen")
const activeTabLabel = computed(() => {
  return tabs.find(t => t.id === currentTab.value)?.label || 'Master'
})

// Konfigurasi Kolom Tabel (Dinamis)
const tableColumns = computed(() => {
  const cols = [
    { key: 'name', label: 'Nama' }
  ]
  if (currentTab.value === 'position') {
    cols.push({ key: 'department_name', label: 'Departemen' })
  }
  if (currentTab.value === 'job_site') {
    cols.push({ key: 'coordinates', label: 'Geofence (Lat, Lon, Radius)' })
  }
  cols.push({ key: 'actions', label: 'Aksi' })
  return cols
})

// Opsi dropdown departemen
const departmentOptions = computed(() => {
  return masterStore.departments.map(d => ({
    value: d.id,
    label: d.name
  }))
})

// Mapping state store berdasarkan tab aktif
const getCurrentTabData = computed(() => {
  switch (currentTab.value) {
    case 'department': return masterStore.departments
    case 'position': return masterStore.positions
    case 'job_site': return masterStore.jobSites
    case 'contract_type': return masterStore.contractTypes
    default: return []
  }
})

// State Pencarian
const searchQuery = ref('')
const filteredData = computed(() => {
  const data = getCurrentTabData.value
  if (!searchQuery.value) return data
  
  const q = searchQuery.value.toLowerCase()
  return data.filter(item => 
    item.name.toLowerCase().includes(q) || 
    (item.description && item.description.toLowerCase().includes(q))
  )
})

// State & Fungsi Form Modal (Tambah/Edit)
const showFormModal = ref(false)
const isEditMode = ref(false)
const formData = reactive({
  id: null,
  name: '',
  department_id: '',
  latitude: -2.9228,
  longitude: 115.1432,
  radius_meters: 100
})

const openFormModal = (item) => {
  if (item) {
    // Mode Edit
    isEditMode.value = true
    formData.id = item.id
    formData.name = item.name
    formData.department_id = item.department_id || ''
    formData.latitude = item.latitude || -2.9228
    formData.longitude = item.longitude || 115.1432
    formData.radius_meters = item.radius_meters || 100
  } else {
    // Mode Tambah
    isEditMode.value = false
    formData.id = null
    formData.name = ''
    formData.department_id = ''
    formData.latitude = -2.9228
    formData.longitude = 115.1432
    formData.radius_meters = 100
  }
  showFormModal.value = true
}

const handleSave = async () => {
  // Validasi sederhana
  if (!formData.name.trim()) {
    toast.error('Nama wajib diisi!')
    return
  }

  if (currentTab.value === 'position' && !formData.department_id) {
    toast.error('Departemen wajib dipilih untuk jabatan ini!')
    return
  }

  try {
    const payload = {
      name: formData.name,
    }
    
    if (currentTab.value === 'job_site') {
      payload.latitude = parseFloat(formData.latitude) || 0
      payload.longitude = parseFloat(formData.longitude) || 0
      payload.radius_meters = parseInt(formData.radius_meters) || 100
    }

    if (currentTab.value === 'position') {
      payload.department_id = formData.department_id
    }

    if (isEditMode.value) {
      // API Update Data
      await masterStore.updateData(currentTab.value, formData.id, payload)
      toast.success(`${activeTabLabel.value} berhasil diperbarui!`)
    } else {
      // API Create Data
      await masterStore.createData(currentTab.value, payload)
      toast.success(`${activeTabLabel.value} baru berhasil ditambahkan!`)
    }
    showFormModal.value = false
  } catch (error) {
    toast.error(masterStore.error || 'Terjadi kesalahan saat menyimpan data.')
  }
}

// State & Fungsi Hapus Modal
const showDeleteModal = ref(false)
const itemToDelete = ref(null)

const confirmDelete = (item) => {
  itemToDelete.value = item
  showDeleteModal.value = true
}

const executeDelete = async () => {
  if (itemToDelete.value) {
    try {
      await masterStore.deleteData(currentTab.value, itemToDelete.value.id)
      toast.success(`${activeTabLabel.value} berhasil dihapus!`)
      showDeleteModal.value = false
      itemToDelete.value = null
    } catch (error) {
      toast.error(masterStore.error || 'Terjadi kesalahan saat menghapus data.')
    }
  }
}
</script>

<style scoped>
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
