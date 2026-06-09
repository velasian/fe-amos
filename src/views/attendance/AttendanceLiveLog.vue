<template>
  <div class="h-full flex flex-col gap-4">
    <!-- Header/Toolbar -->
    <div class="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-100 shrink-0">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-amos-primary/10 flex items-center justify-center text-amos-primary">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </div>
        <div>
          <h1 class="text-lg font-bold text-gray-900 leading-none">Live Attendance Stream</h1>
          <p class="text-xs font-medium mt-1 flex items-center gap-1.5" :class="isConnected ? 'text-green-600' : 'text-amber-500'">
            <span class="w-2 h-2 rounded-full animate-pulse" :class="isConnected ? 'bg-green-500' : 'bg-amber-500'"></span>
            {{ isConnected ? 'Terhubung secara real-time...' : 'Menghubungkan ke server...' }}
          </p>
        </div>
      </div>
    </div>

    <!-- Main Split View -->
    <div class="flex-1 flex gap-4 min-h-0">
      
      <!-- Kiri: Feed Log -->
      <div class="w-[60%] bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
        <div class="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h2 class="font-bold text-gray-800 text-sm">Aktivitas Hari Ini</h2>
          <span class="text-xs font-semibold px-2 py-1 bg-gray-100 text-gray-600 rounded-md">{{ logs.length }} Entri</span>
        </div>
        
        <div class="flex-1 overflow-y-auto p-4 custom-scrollbar">
          <!-- Placeholder state -->
          <div v-if="logs.length === 0" class="h-full flex flex-col items-center justify-center text-gray-400">
            <svg class="w-16 h-16 mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p class="text-sm font-medium">Belum ada aktivitas terekam.</p>
            <p class="text-xs mt-1">Silakan tap kartu pada mesin NFC untuk memulai.</p>
          </div>

          <!-- Live Feed List -->
          <transition-group v-else name="list" tag="div" class="flex flex-col gap-3">
            <div 
              v-for="log in logs" 
              :key="log.id" 
              @click="selectedLog = log"
              class="p-3 bg-white border rounded-xl shadow-sm hover:shadow-md hover:border-amos-primary/30 transition-all cursor-pointer flex gap-4 items-center"
              :class="selectedLog?.id === log.id ? 'border-amos-primary bg-teal-50/20 shadow-md ring-1 ring-amos-primary/20' : 'border-gray-100'"
            >
              <div class="w-12 h-12 rounded-lg bg-gray-100 border border-gray-200 overflow-hidden shrink-0 relative">
                <img v-if="log.selfie_url" :src="log.selfie_url" class="w-full h-full object-cover" />
                <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
                  <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                </div>
                <!-- Indikator Geofence -->
                <div class="absolute -bottom-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center" :class="log.is_within_geofence ? 'bg-green-500' : 'bg-red-500'">
                  <svg v-if="log.is_within_geofence" class="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
                  <svg v-else class="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12"/></svg>
                </div>
              </div>
              <div class="flex-1 min-w-0">
                <h3 class="font-bold text-gray-900 truncate">{{ log.employee_name }}</h3>
                <p class="text-[11px] font-medium text-gray-500 truncate">NRP: {{ log.employee_nrp }}</p>
              </div>
              <div class="flex flex-col items-end justify-center gap-1.5 shrink-0">
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider" :class="log.type === 'clock_in' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-amber-50 text-amber-700 border border-amber-100'">
                  {{ log.type === 'clock_in' ? 'Masuk' : 'Keluar' }}
                </span>
                <span class="text-[10px] font-semibold text-gray-400 font-mono">
                  {{ new Date(log.recorded_at).toLocaleTimeString('id-ID', {hour: '2-digit', minute:'2-digit', second:'2-digit'}) }}
                </span>
              </div>
            </div>
          </transition-group>
        </div>
      </div>

      <!-- Kanan: Panel Detail -->
      <div class="w-[40%] bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
        <div class="p-4 border-b border-gray-100 bg-gray-50/50">
          <h2 class="font-bold text-gray-800 text-sm">Detail Aktivitas</h2>
        </div>
        
        <div v-if="!selectedLog" class="flex-1 p-6 flex flex-col items-center justify-center text-center text-gray-400">
          <div class="w-24 h-24 rounded-2xl bg-gray-50 border-2 border-dashed border-gray-200 flex items-center justify-center mb-4">
            <svg class="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <p class="text-sm font-medium text-gray-500">Pilih salah satu log di samping</p>
          <p class="text-xs mt-1">Untuk melihat foto selfie dan data validasi GPS secara detail.</p>
        </div>

        <div v-else class="flex-1 overflow-y-auto p-6 flex flex-col gap-6 custom-scrollbar">
          <!-- Header Karyawan -->
          <div class="flex items-center gap-4">
            <div class="w-16 h-16 bg-amos-primary/10 rounded-2xl flex items-center justify-center text-amos-primary font-bold text-xl shrink-0">
              {{ selectedLog.employee_name.charAt(0).toUpperCase() }}
            </div>
            <div>
              <h3 class="text-lg font-bold text-gray-900 leading-tight">{{ selectedLog.employee_name }}</h3>
              <p class="text-sm font-mono text-gray-500 mt-1">{{ selectedLog.employee_nrp }}</p>
              <div class="flex flex-wrap gap-2 mt-2">
                <span class="text-[10px] font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded-md">{{ selectedLog.department_name || 'Dept. Tidak Diketahui' }}</span>
                <span class="text-[10px] font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded-md">{{ selectedLog.position_name || 'Jabatan Tidak Diketahui' }}</span>
              </div>
            </div>
          </div>

          <hr class="border-gray-100" />

          <!-- Informasi Kehadiran -->
          <div class="grid grid-cols-2 gap-4">
            <div class="bg-gray-50 rounded-xl p-3 border border-gray-100">
              <p class="text-xs text-gray-500 font-medium mb-1">Tipe Presensi</p>
              <p class="font-bold text-sm" :class="selectedLog.type === 'clock_in' ? 'text-emerald-600' : 'text-amber-600'">
                {{ selectedLog.type === 'clock_in' ? 'Clock In (Masuk)' : 'Clock Out (Keluar)' }}
              </p>
            </div>
            <div class="bg-gray-50 rounded-xl p-3 border border-gray-100">
              <p class="text-xs text-gray-500 font-medium mb-1">Waktu</p>
              <p class="font-bold text-sm text-gray-800">
                {{ new Date(selectedLog.recorded_at).toLocaleTimeString('id-ID', {hour: '2-digit', minute:'2-digit', second:'2-digit'}) }}
              </p>
            </div>
          </div>

          <!-- Validasi Lokasi (Geofencing) -->
          <div>
            <h4 class="text-xs font-bold text-gray-800 uppercase tracking-wider mb-3">Validasi Lokasi (Geofencing)</h4>
            <div class="rounded-xl border p-4 flex gap-4 items-start" :class="selectedLog.is_within_geofence ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-100'">
              <div class="w-10 h-10 rounded-full flex items-center justify-center shrink-0" :class="selectedLog.is_within_geofence ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p class="font-bold text-sm mb-1" :class="selectedLog.is_within_geofence ? 'text-emerald-800' : 'text-rose-800'">
                  {{ selectedLog.is_within_geofence ? 'Di Dalam Area Kerja' : 'Di Luar Area Kerja' }}
                </p>
                <p class="text-xs" :class="selectedLog.is_within_geofence ? 'text-emerald-600' : 'text-rose-600'">
                  Jarak dari titik pusat Job Site ({{ selectedLog.job_site_name || '?' }}): <strong>{{ selectedLog.geofence_distance?.toFixed(1) || 0 }} meter</strong>.
                </p>
                <div class="mt-2 text-[10px] font-mono bg-white/50 px-2 py-1 rounded inline-block" :class="selectedLog.is_within_geofence ? 'text-emerald-700' : 'text-rose-700'">
                  GPS: {{ selectedLog.latitude }}, {{ selectedLog.longitude }}
                </div>
              </div>
            </div>
          </div>

          <!-- Foto Selfie -->
          <div class="flex-1 flex flex-col min-h-[250px]">
            <h4 class="text-xs font-bold text-gray-800 uppercase tracking-wider mb-3">Foto Bukti (Selfie)</h4>
            <div class="flex-1 bg-gray-100 rounded-xl border border-gray-200 overflow-hidden relative group">
              <img v-if="selectedLog.selfie_url" :src="selectedLog.selfie_url" alt="Selfie" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div v-else class="w-full h-full flex flex-col items-center justify-center text-gray-400">
                <svg class="w-10 h-10 mb-2 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                <span class="text-xs font-medium">Foto tidak tersedia</span>
              </div>
              
              <!-- Badge Keterlambatan overlay pada foto -->
              <div v-if="selectedLog.is_late" class="absolute top-3 left-3 bg-red-500/90 backdrop-blur text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-lg">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Terlambat {{ selectedLog.late_minutes }} Menit
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '../../stores/auth'
import api from '../../api/axios'

const authStore = useAuthStore()
const logs = ref([])
const selectedLog = ref(null)
const isConnected = ref(false)
let eventSource = null

const connectSSE = () => {
  let token = authStore.token
  if (!token) {
    const authData = localStorage.getItem('amos-auth')
    if (authData) {
      try {
        token = JSON.parse(authData).token
      } catch (e) {}
    }
  }
  if (!token) {
    console.error('[SSE] Token not found, cannot connect')
    return
  }

  // Menyesuaikan dengan base URL axios
  const baseURL = api.defaults.baseURL || import.meta.env.VITE_API_URL
  const sseUrl = `${baseURL}/iot/listen?token=${token}`

  eventSource = new EventSource(sseUrl)

  eventSource.onopen = () => {
    isConnected.value = true
    console.log('[SSE] Connection opened')
  }

  // Menangkap heartbeat awal dari server
  eventSource.addEventListener('connected', (e) => {
    isConnected.value = true
    console.log('[SSE] Heartbeat received, officially connected')
  })

  // Task 2.2: Menangkap event absensi sukses secara real-time
  eventSource.addEventListener('attendance_verified', (e) => {
    try {
      const data = JSON.parse(e.data)
      // Tambahkan data baru ke tumpukan paling atas (mirip terminal)
      logs.value.unshift(data)
      
      // Limit array agar memori browser tidak penuh (maks 100 entri visual)
      if (logs.value.length > 100) {
        logs.value.pop()
      }
    } catch (err) {
      console.error('Error parsing SSE data:', err)
    }
  })

  eventSource.onerror = (err) => {
    console.error('[SSE] Connection lost, retrying...', err)
    isConnected.value = false
    eventSource.close()
    
    // Auto reconnect setelah 5 detik jika terputus
    setTimeout(() => {
      if (!isConnected.value) connectSSE()
    }, 5000)
  }
}

const fetchTodayLogs = async () => {
  try {
    // Gunakan zona waktu lokal untuk mendapatkan tanggal hari ini
    const now = new Date()
    // Mengurangi offset timezone agar toISOString() mengembalikan tanggal lokal yang benar
    const today = new Date(now.getTime() - (now.getTimezoneOffset() * 60000)).toISOString().split('T')[0]
    
    const response = await api.get('/attendances', {
      params: {
        limit: 50,
        start_date: today,
        end_date: today
      }
    })
    
    if (response.data && response.data.data && response.data.data.data) {
      logs.value = response.data.data.data
    }
  } catch (error) {
    console.error('Gagal mengambil riwayat absensi:', error)
  }
}

onMounted(() => {
  fetchTodayLogs()
  connectSSE()
})

onUnmounted(() => {
  if (eventSource) {
    eventSource.close()
  }
})
</script>

<style scoped>
.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}
.list-enter-from {
  opacity: 0;
  transform: translateY(-20px) scale(0.98);
}
.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #E5E7EB;
  border-radius: 4px;
}
.custom-scrollbar:hover::-webkit-scrollbar-thumb {
  background: #D1D5DB;
}
</style>
