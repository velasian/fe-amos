<template>
  <div class="space-y-6 animate-fade-in font-sans pb-10">
    <!-- Header & Action -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 class="text-2xl font-bold text-slate-800 tracking-tight">Rekapitulasi Kehadiran</h1>
        <p class="text-sm text-slate-500 mt-1">Laporan kehadiran periode cut-off (Tanggal 26 - 25)</p>
      </div>
      
      <div class="flex items-center gap-3 w-full sm:w-auto">
        <div class="relative flex-1 sm:flex-none">
          <select 
            v-model="selectedPeriod" 
            class="w-full sm:w-64 appearance-none pl-10 pr-8 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all cursor-pointer shadow-sm"
          >
            <option v-for="period in periodOptions" :key="period.id" :value="period.id">
              {{ period.label }}
            </option>
          </select>
          <CalendarIcon class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <ChevronDownIcon class="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
        
        <button @click="exportToExcel" class="flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 font-bold text-sm rounded-xl transition-all whitespace-nowrap shadow-sm border border-emerald-100">
          <ArrowDownTrayIcon class="w-4 h-4" />
          <span class="hidden sm:inline">Export Excel</span>
        </button>
      </div>
    </div>

    <!-- Summary Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-5 gap-4">
      <!-- Total Karyawan -->
      <div class="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col gap-2 hover:shadow-md transition-shadow">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center shrink-0">
            <UsersIcon class="w-5 h-5" />
          </div>
          <p class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pegawai</p>
        </div>
        <div class="flex items-baseline gap-2">
          <h3 class="text-2xl font-black text-slate-800">{{ summary.totalEmployees }}</h3>
        </div>
      </div>

      <!-- Total Hadir -->
      <div class="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col gap-2 hover:shadow-md transition-shadow">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-emerald-50 text-emerald-500 rounded-xl flex items-center justify-center shrink-0">
            <CheckBadgeIcon class="w-5 h-5" />
          </div>
          <p class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Hadir (Rata-rata)</p>
        </div>
        <div class="flex items-baseline gap-2">
          <h3 class="text-2xl font-black text-slate-800">{{ summary.avgHadir }}</h3>
          <span class="text-xs font-semibold text-slate-500">Hari</span>
        </div>
      </div>

      <!-- Total Off -->
      <div class="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col gap-2 hover:shadow-md transition-shadow">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-slate-100 text-slate-500 rounded-xl flex items-center justify-center shrink-0">
            <MoonIcon class="w-5 h-5" />
          </div>
          <p class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Off Roster</p>
        </div>
        <div class="flex items-baseline gap-2">
          <h3 class="text-2xl font-black text-slate-800">{{ summary.totalOff }}</h3>
          <span class="text-xs font-semibold text-slate-500">Hari</span>
        </div>
      </div>

      <!-- Total Cuti -->
      <div class="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col gap-2 hover:shadow-md transition-shadow">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center shrink-0">
            <CalendarIcon class="w-5 h-5" />
          </div>
          <p class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Cuti</p>
        </div>
        <div class="flex items-baseline gap-2">
          <h3 class="text-2xl font-black text-slate-800">{{ summary.totalCuti }}</h3>
          <span class="text-xs font-semibold text-slate-500">Hari</span>
        </div>
      </div>

      <!-- Total MCU -->
      <div class="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col gap-2 hover:shadow-md transition-shadow">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-purple-50 text-purple-500 rounded-xl flex items-center justify-center shrink-0">
            <HeartIcon class="w-5 h-5" />
          </div>
          <p class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">MCU</p>
        </div>
        <div class="flex items-baseline gap-2">
          <h3 class="text-2xl font-black text-slate-800">{{ summary.totalMcu }}</h3>
          <span class="text-xs font-semibold text-slate-500">Hari</span>
        </div>
      </div>
    </div>

    <!-- Main Table Excel-like Grid -->
    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col relative">
      <!-- Search & Filter Bar -->
      <div class="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row gap-4 justify-between items-center z-10">
        <div class="relative w-full sm:max-w-xs">
          <MagnifyingGlassIcon class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="Cari nama atau NRP..." 
            class="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all placeholder:text-slate-400"
          >
        </div>
        
        <div class="flex items-center gap-3 text-xs font-semibold">
          <div class="flex items-center gap-1.5"><span class="w-3 h-3 rounded bg-emerald-100 border border-emerald-200"></span><span class="text-slate-500">Hadir</span></div>
          <div class="flex items-center gap-1.5"><span class="w-3 h-3 rounded bg-slate-100 border border-slate-200"></span><span class="text-slate-500">Off</span></div>
          <div class="flex items-center gap-1.5"><span class="w-3 h-3 rounded bg-amber-100 border border-amber-200"></span><span class="text-slate-500">Cuti</span></div>
          <div class="flex items-center gap-1.5"><span class="w-3 h-3 rounded bg-purple-100 border border-purple-200"></span><span class="text-slate-500">MCU</span></div>
        </div>
      </div>

      <!-- Data Table -->
      <div class="overflow-x-auto">
        <table class="w-full text-center text-xs whitespace-nowrap border-collapse">
          <thead class="bg-slate-50 font-semibold text-slate-600 sticky top-0 z-20 shadow-sm">
            <tr>
              <th rowspan="2" class="px-3 py-2 border-r border-b border-slate-200 bg-slate-50 sticky left-0 z-30 min-w-[220px] text-left">NRP & Nama Pegawai</th>
              <th :colspan="daysInPeriod.length" class="py-2 border-r border-b border-slate-200 bg-slate-100 tracking-wider">Tanggal (26 - 25)</th>
              <th colspan="4" class="p-2 border-b border-slate-200 bg-blue-50 tracking-wider">Total</th>
            </tr>
            <tr>
              <!-- Date columns -->
              <th 
                v-for="day in daysInPeriod" 
                :key="day.date" 
                class="p-2 border-r border-b border-slate-200 min-w-[32px] w-[32px] transition-colors" 
                :class="[
                  day.isToday ? 'bg-amber-200/60 text-amber-900 border-b-amber-300' : (day.isWeekend ? 'bg-rose-50/50 text-rose-500' : '')
                ]"
              >
                <div class="flex flex-col items-center gap-0.5">
                  <span class="text-[9px] font-bold opacity-50">{{ day.dayName }}</span>
                  <span>{{ day.dateNum }}</span>
                </div>
              </th>
              
              <!-- Summary columns -->
              <th class="p-2 border-r border-b border-slate-200 bg-emerald-50 text-emerald-700 w-12">H</th>
              <th class="p-2 border-r border-b border-slate-200 bg-slate-100 text-slate-600 w-12">O</th>
              <th class="p-2 border-r border-b border-slate-200 bg-amber-50 text-amber-700 w-12">C</th>
              <th class="p-2 border-b border-slate-200 bg-purple-50 text-purple-700 w-12">M</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-if="isLoading" class="animate-pulse">
              <td :colspan="daysInPeriod.length + 6" class="px-5 py-12 text-center text-slate-400 font-medium">Memuat data rekapitulasi...</td>
            </tr>
            <tr v-else-if="filteredData.length === 0">
              <td :colspan="daysInPeriod.length + 6" class="px-5 py-12 text-center text-slate-400 font-medium">Tidak ada data pegawai.</td>
            </tr>
            <tr 
              v-else 
              v-for="item in paginatedData" 
              :key="item.id" 
              class="hover:bg-slate-50/50 transition-colors group"
            >
              <!-- Sticky Left Column -->
              <td class="px-3 py-2 border-r border-slate-200 bg-white group-hover:bg-slate-50 sticky left-0 z-10 text-left transition-colors">
                <div class="flex items-center gap-3">
                  <span class="text-[10px] text-slate-500 font-mono tracking-wide w-20 shrink-0">{{ item.nrp }}</span>
                  <span class="font-bold text-slate-800 text-[11px] leading-tight truncate">{{ item.name }}</span>
                </div>
              </td>
              
              <!-- Daily Status -->
              <td 
                v-for="(day, idx) in daysInPeriod" 
                :key="idx"
                @click="!day.isFuture ? openEditModal(item, day) : null"
                class="border-r border-slate-200 p-1 transition-colors relative group/cell"
                :class="[
                  day.isToday ? 'bg-amber-50/50' : (day.isWeekend ? 'bg-rose-50/30' : ''),
                  !day.isFuture ? 'cursor-pointer hover:bg-blue-50/50' : 'cursor-not-allowed opacity-50'
                ]"
              >
                <div 
                  v-if="item.attendance[idx]"
                  class="w-full h-7 flex items-center justify-center rounded font-bold text-[10px]"
                  :class="getCellClass(item.attendance[idx])"
                >
                  {{ item.attendance[idx] }}
                </div>
                <div v-else class="w-full h-7"></div>
                <div v-if="!day.isFuture" class="absolute inset-[1px] border-2 border-transparent group-hover/cell:border-blue-400 rounded transition-all pointer-events-none"></div>
              </td>
              
              <!-- Totals -->
              <td class="p-2 border-r border-slate-200 font-bold bg-emerald-50/50 text-emerald-700">{{ getTotals(item.attendance, 'H') }}</td>
              <td class="p-2 border-r border-slate-200 font-bold bg-slate-50 text-slate-600">{{ getTotals(item.attendance, 'O') }}</td>
              <td class="p-2 border-r border-slate-200 font-bold bg-amber-50/50 text-amber-700">{{ getTotals(item.attendance, 'C') }}</td>
              <td class="p-2 border-slate-200 font-bold bg-purple-50/50 text-purple-700">{{ getTotals(item.attendance, 'M') }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div class="p-3 border-t border-slate-100 bg-white flex items-center justify-between text-xs text-slate-500 z-10">
        <div>
          Menampilkan <span class="font-bold text-slate-800">{{ paginationStart }}</span> 
          hingga <span class="font-bold text-slate-800">{{ paginationEnd }}</span> 
          dari <span class="font-bold text-slate-800">{{ filteredData.length }}</span> pegawai
        </div>
        <div class="flex items-center gap-1">
          <button 
            @click="prevPage" 
            :disabled="currentPage === 1"
            class="px-2 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Sebelumnya
          </button>
          
          <div class="flex items-center px-2 font-bold text-slate-700">
            {{ currentPage }} / {{ totalPages }}
          </div>
          
          <button 
            @click="nextPage" 
            :disabled="currentPage === totalPages || totalPages === 0"
            class="px-2 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Selanjutnya
          </button>
        </div>
      </div>
    </div>
    
    <!-- Edit Manual Modal -->
    <div v-if="showEditModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm transition-opacity">
      <div class="bg-white rounded-2xl w-full max-w-sm shadow-xl overflow-hidden">
        <div class="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h3 class="font-bold text-slate-800">Ubah Kehadiran Manual</h3>
          <button @click="showEditModal = false" class="text-slate-400 hover:text-slate-600">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
        <div class="p-4 space-y-4">
          <div class="bg-slate-50 rounded-xl p-3 text-sm">
            <div class="flex justify-between mb-1">
              <span class="text-slate-500">Pegawai:</span>
              <span class="font-bold text-slate-800">{{ editingData.employeeName }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-500">Tanggal:</span>
              <span class="font-bold text-slate-800">{{ editingData.dateStr }}</span>
            </div>
          </div>
          
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-2">Status Kehadiran</label>
            <div class="grid grid-cols-2 gap-2">
              <button @click="editingData.status = 'H'" :class="editingData.status === 'H' ? 'bg-emerald-500 text-white border-emerald-600' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'" class="border rounded-lg py-2 font-bold transition-colors">H (Hadir)</button>
              <button @click="editingData.status = 'O'" :class="editingData.status === 'O' ? 'bg-rose-500 text-white border-rose-600' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'" class="border rounded-lg py-2 font-bold transition-colors">O (Off)</button>
              <button @click="editingData.status = 'C'" :class="editingData.status === 'C' ? 'bg-amber-500 text-white border-amber-600' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'" class="border rounded-lg py-2 font-bold transition-colors">C (Cuti)</button>
              <button @click="editingData.status = 'M'" :class="editingData.status === 'M' ? 'bg-purple-500 text-white border-purple-600' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'" class="border rounded-lg py-2 font-bold transition-colors">M (MCU)</button>
            </div>
            <button @click="editingData.status = ''" class="w-full mt-2 py-2 border border-slate-200 rounded-lg text-slate-500 font-bold hover:bg-slate-50 transition-colors">
              Hapus / Kosongkan
            </button>
          </div>
        </div>
        <div class="p-4 border-t border-slate-100 flex gap-2">
          <button @click="showEditModal = false" class="flex-1 py-2 font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors">Batal</button>
          <button @click="saveManualEdit" :disabled="isSaving" class="flex-1 py-2 font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors disabled:opacity-50">
            {{ isSaving ? 'Menyimpan...' : 'Simpan' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import api from '../../api/axios'
import ExcelJS from 'exceljs'
import { saveAs } from 'file-saver'
import { 
  UsersIcon, 
  MagnifyingGlassIcon, 
  ArrowDownTrayIcon,
  CalendarIcon,
  ChevronDownIcon,
  CheckBadgeIcon,
  MoonIcon,
  HeartIcon
} from '@heroicons/vue/24/outline'

import { useToastStore } from '../../stores/toast'

// Filter state
const searchQuery = ref('')
const selectedPeriod = ref('2026-07')
const isLoading = ref(false)
const toast = useToastStore()

// Edit Modal State
const showEditModal = ref(false)
const isSaving = ref(false)
const editingData = ref({
  employeeId: null,
  employeeName: '',
  dateStr: '',
  status: ''
})

// Helper function to get YYYY-MM-DD in UTC+8
const getUTC8DateStr = (dateInput) => {
  const d = new Date(dateInput)
  const utc8Time = new Date(d.getTime() + (8 * 3600 * 1000))
  return `${utc8Time.getUTCFullYear()}-${String(utc8Time.getUTCMonth()+1).padStart(2, '0')}-${String(utc8Time.getUTCDate()).padStart(2, '0')}`
}

// Generate Days array (26th of prev month to 25th of current month)
const daysInPeriod = computed(() => {
  const days = []
  const currentMonth = parseInt(selectedPeriod.value.split('-')[1]) - 1 // 0-indexed
  const currentYear = parseInt(selectedPeriod.value.split('-')[0])
  
  // Previous month 26th
  let d = new Date(currentYear, currentMonth - 1, 26)
  const endDate = new Date(currentYear, currentMonth, 25)
  
  const today = new Date()
  const todayDateStr = getUTC8DateStr(today)
  
  const dayNames = ['Mg', 'Sn', 'Sl', 'Rb', 'Km', 'Jm', 'Sb']
  
  while (d <= endDate) {
    const isToday = (d.getFullYear() === today.getFullYear() && 
                     d.getMonth() === today.getMonth() && 
                     d.getDate() === today.getDate())

    days.push({
      date: new Date(d),
      dateNum: d.getDate(),
      dayName: dayNames[d.getDay()],
      isWeekend: d.getDay() === 0, // Sunday
      isToday: isToday,
      isFuture: d > today
    })
    d.setDate(d.getDate() + 1)
  }
  return days
})

const periodOptions = computed(() => {
  const options = []
  const today = new Date()
  for (let i = 0; i < 4; i++) {
    const d = new Date(today.getFullYear(), today.getMonth() - i, 1)
    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
    const label = `Periode ${monthNames[d.getMonth()]} (26 ${monthNames[d.getMonth() === 0 ? 11 : d.getMonth() - 1].substr(0, 3)} - 25 ${monthNames[d.getMonth()].substr(0, 3)} ${year})`
    options.push({ id: `${year}-${month}`, label })
  }
  return options
})

// Set initial period to current month
selectedPeriod.value = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`

const recapData = ref([])

const fetchRecapData = async () => {
  isLoading.value = true
  try {
    // Get start date and end date from selectedPeriod
    const year = parseInt(selectedPeriod.value.split('-')[0])
    const month = parseInt(selectedPeriod.value.split('-')[1]) // 1-12
    const startDate = `${month === 1 ? year - 1 : year}-${String(month === 1 ? 12 : month - 1).padStart(2, '0')}-26`
    const endDate = `${year}-${String(month).padStart(2, '0')}-25`

    // Fetch all employees
    const empRes = await api.get('/employees?limit=1000')
    const employees = empRes.data.data.data || []

    // Fetch attendances for period
    const attRes = await api.get(`/attendances?start_date=${startDate}&end_date=${endDate}&limit=5000`)
    const attendances = attRes.data.data.data || []

    // Fetch MCU schedules
    let mcus = []
    try {
      const mcuRes = await api.get('/mcu')
      mcus = Array.isArray(mcuRes.data) ? mcuRes.data : (mcuRes.data?.data || [])
    } catch(e) {
      console.log('MCU fetch error/no permission', e)
    }

    // Map attendances and MCUs into an object
    const attMap = {}
    
    // Map MCU first (M)
    mcus.forEach(mcu => {
      if (!attMap[mcu.pegawai_id]) attMap[mcu.pegawai_id] = {}
      if (mcu.tanggal_mcu) {
        const dateKey = mcu.tanggal_mcu.split('T')[0]
        attMap[mcu.pegawai_id][dateKey] = 'M'
      }
    })

    // Map Attendances (Overrides MCU if real tap or manual override exists)
    attendances.forEach(att => {
      if (!attMap[att.employee_id]) attMap[att.employee_id] = {}
      const dateKey = getUTC8DateStr(att.recorded_at)
      attMap[att.employee_id][dateKey] = att.status || 'H' 
    })

    // Construct the recap matrix
    const data = []
    employees.forEach(emp => {
      const attendanceArr = daysInPeriod.value.map(dayObj => {
        const dateStr = getUTC8DateStr(dayObj.date)
        
        if (attMap[emp.id] && attMap[emp.id][dateStr]) {
          const val = attMap[emp.id][dateStr]
          // Hide 'H' and 'O' if it's in the future
          if (dayObj.isFuture && (val === 'H' || val === 'O')) return ''
          return val
        }
        
        return '' // Empty means no record
      })

      data.push({
        id: emp.id,
        name: emp.name,
        nrp: emp.nrp,
        attendance: attendanceArr
      })
    })

    recapData.value = data
  } catch (error) {
    console.error('Failed to fetch recap data:', error)
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchRecapData()
})

// Modal actions
const openEditModal = (employeeItem, dayObj) => {
  const dateStr = getUTC8DateStr(dayObj.date)
  const currentIdx = daysInPeriod.value.findIndex(d => getUTC8DateStr(d.date) === dateStr)
  
  editingData.value = {
    employeeId: employeeItem.id,
    employeeName: employeeItem.name,
    dateStr: dateStr,
    status: employeeItem.attendance[currentIdx] || ''
  }
  showEditModal.value = true
}

const saveManualEdit = async () => {
  isSaving.value = true
  try {
    await api.post('/attendances/manual', {
      employee_id: editingData.value.employeeId,
      date: editingData.value.dateStr,
      status: editingData.value.status
    })
    
    toast.success('Kehadiran berhasil diperbarui')
    showEditModal.value = false
    await fetchRecapData() // Refresh grid
  } catch (error) {
    toast.error(error.response?.data?.error || 'Gagal menyimpan perubahan manual')
  } finally {
    isSaving.value = false
  }
}

watch(selectedPeriod, () => {
  fetchRecapData()
})

const getTotals = (arr, code) => {
  return arr.filter(c => c === code).length
}

const summary = computed(() => {
  const total = recapData.value.length
  if (total === 0) return { totalEmployees: 0, avgHadir: 0, totalOff: 0, totalCuti: 0, totalMcu: 0 }
  
  let sumHadir = 0; let sumOff = 0; let sumCuti = 0; let sumMcu = 0
  
  recapData.value.forEach(item => {
    sumHadir += getTotals(item.attendance, 'H')
    sumOff += getTotals(item.attendance, 'O')
    sumCuti += getTotals(item.attendance, 'C')
    sumMcu += getTotals(item.attendance, 'M')
  })
  
  return {
    totalEmployees: total,
    avgHadir: Math.round(sumHadir / total),
    totalOff: sumOff,
    totalCuti: sumCuti,
    totalMcu: sumMcu
  }
})

const filteredData = computed(() => {
  let result = recapData.value
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(item => 
      item.name.toLowerCase().includes(query) || 
      item.nrp.toLowerCase().includes(query)
    )
  }
  // Reset pagination when searching
  return result
})

// Pagination logic
const currentPage = ref(1)
const itemsPerPage = 15

const totalPages = computed(() => Math.ceil(filteredData.value.length / itemsPerPage))

const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredData.value.slice(start, end)
})

const paginationStart = computed(() => {
  if (filteredData.value.length === 0) return 0
  return ((currentPage.value - 1) * itemsPerPage) + 1
})

const paginationEnd = computed(() => {
  const end = currentPage.value * itemsPerPage
  return end > filteredData.value.length ? filteredData.value.length : end
})

const prevPage = () => {
  if (currentPage.value > 1) currentPage.value--
}

const nextPage = () => {
  if (currentPage.value < totalPages.value) currentPage.value++
}

const getCellClass = (code) => {
  switch (code) {
    case 'H': return 'bg-emerald-100 text-emerald-700'
    case 'O': return 'bg-slate-200 text-slate-700'
    case 'C': return 'bg-amber-200 text-amber-800'
    case 'M': return 'bg-purple-200 text-purple-800'
    default: return ''
  }
}

const getInitials = (name) => {
  if (!name) return '?'
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
}

const exportToExcel = async () => {
  if (recapData.value.length === 0) return

  const workbook = new ExcelJS.Workbook()
  const worksheet = workbook.addWorksheet('Rekap Kehadiran')

  // Create header row
  const header = ["NRP", "Nama Pegawai"]
  daysInPeriod.value.forEach(day => {
    header.push(`${day.dateNum} ${day.dayName}`)
  })
  header.push("Hadir (H)", "Off (O)", "Cuti (C)", "MCU (M)")
  
  const headerRow = worksheet.addRow(header)
  
  // Style header row
  headerRow.eachCell((cell) => {
    cell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFE2E8F0' } // Slate-200
    }
    cell.font = { bold: true, color: { argb: 'FF334155' } }
    cell.alignment = { horizontal: 'center', vertical: 'middle' }
    cell.border = {
      top: {style:'thin'}, left: {style:'thin'}, bottom: {style:'thin'}, right: {style:'thin'}
    }
  })

  // Set column widths
  worksheet.getColumn(1).width = 15 // NRP
  worksheet.getColumn(2).width = 30 // Nama Pegawai
  
  let currentColumnIndex = 3
  daysInPeriod.value.forEach(() => {
    worksheet.getColumn(currentColumnIndex).width = 7
    currentColumnIndex++
  })
  
  // Totals columns widths
  worksheet.getColumn(currentColumnIndex).width = 12
  worksheet.getColumn(currentColumnIndex+1).width = 12
  worksheet.getColumn(currentColumnIndex+2).width = 12
  worksheet.getColumn(currentColumnIndex+3).width = 12

  // Add data rows
  recapData.value.forEach(item => {
    const rowData = [item.nrp, item.name || '']
    
    // Add daily status
    item.attendance.forEach(status => {
      rowData.push(status || '')
    })

    // Add totals
    rowData.push(getTotals(item.attendance, 'H'))
    rowData.push(getTotals(item.attendance, 'O'))
    rowData.push(getTotals(item.attendance, 'C'))
    rowData.push(getTotals(item.attendance, 'M'))
    
    const row = worksheet.addRow(rowData)

    // Style the data cells
    row.eachCell((cell, colNumber) => {
      cell.border = {
        top: {style:'thin'}, left: {style:'thin'}, bottom: {style:'thin'}, right: {style:'thin'}
      }
      
      if (colNumber > 2 && colNumber < currentColumnIndex) {
        cell.alignment = { horizontal: 'center', vertical: 'middle' }
        const status = cell.value
        
        let bgColor = null
        let fontColor = 'FF334155' // default slate
        
        if (status === 'H') {
          bgColor = 'FFD1FAE5'
          fontColor = 'FF047857'
        } else if (status === 'O') {
          bgColor = 'FFE2E8F0'
          fontColor = 'FF334155'
        } else if (status === 'C') {
          bgColor = 'FFFDE68A'
          fontColor = 'FF92400E'
        } else if (status === 'M') {
          bgColor = 'FFE9D5FF'
          fontColor = 'FF6B21A8'
        }

        if (bgColor) {
          cell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: bgColor }
          }
        }
        cell.font = { bold: true, color: { argb: fontColor } }
      } else if (colNumber >= currentColumnIndex) {
        cell.alignment = { horizontal: 'center', vertical: 'middle' }
        cell.font = { bold: true }
      }
    })
  })

  // Export
  const buffer = await workbook.xlsx.writeBuffer()
  const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
  saveAs(blob, `Rekap_Kehadiran_${selectedPeriod.value}.xlsx`)
}
</script>

<style scoped>
/* No internal vertical scroll, allow table to flow naturally */
</style>


