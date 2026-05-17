<template>
  <div class="animate-fade-in h-full flex flex-col min-h-0">
    <!-- Kontainer utama halaman Ringkasan (Dashboard). Menggunakan efek animate-fade-in agar muncul perlahan saat halaman dimuat. -->
    
    <!-- Bento Grid Container: Mengatur tata letak menggunakan CSS Grid. 
         'grid-rows-3' membagi ruang vertikal menjadi 3 bagian yang sama rata agar widget merentang (stretch) sampai bawah. -->
    <div class="grid grid-cols-1 lg:grid-cols-4 lg:grid-rows-3 gap-5 h-full min-h-0">

      <!-- Bento Item 1: Welcome Card (Tema Berwarna / Dark Teal) -->
      <!-- 'col-span-1 lg:col-span-2' membuatnya mengambil lebar 2 kolom di layar besar. -->
      <!-- 'row-span-1' berarti ia memakan tinggi 1 baris (160px). -->
      <!-- Gradien mengambil warna dasar tema (Teal) untuk menonjolkan fitur desain 'Rich Aesthetics' -->
      <div class="col-span-1 lg:col-span-2 row-span-1 rounded-3xl p-5 flex flex-col justify-between bg-gradient-to-br from-amos-dark via-amos-darker to-[#031A1C] text-white shadow-lg relative overflow-hidden group">
        
        <!-- Dekorasi lingkaran abstrak di kanan atas untuk estetika premium (blur-2xl menciptakan efek glow) -->
        <div class="absolute -top-12 -right-12 w-32 h-32 bg-amos-primary/20 rounded-full blur-2xl group-hover:bg-amos-primary/30 transition-all duration-700"></div>
        
        <!-- Bagian atas kartu: Salam sapaan -->
        <div>
          <!-- Teks sapaan kecil dengan warna cyan pudar agar kontras tapi tidak menyaingi nama -->
          <h2 class="text-amos-primary text-sm font-semibold tracking-wider uppercase mb-1">Selamat Datang Kembali,</h2>
          <!-- Nama pengguna dinamis dari auth store -->
          <p class="text-3xl font-bold tracking-tight z-10 relative">{{ authStore.user?.nama_lengkap || 'Admin AMOS' }}</p>
        </div>
        
        <!-- Bagian bawah kartu: Info singkat dan tombol aksi -->
        <div class="flex items-center justify-between z-10 relative">
          <!-- max-w-[70%] mencegah teks menabrak tombol panah di kanannya -->
          <p class="text-gray-400 text-sm max-w-[70%] leading-relaxed">
            Sistem mendeteksi <span class="text-white font-medium">{{ stats?.today?.absent || 0 }} pegawai</span> belum melakukan presensi pagi ini.
          </p>
          
          <!-- Tombol aksi cepat dengan efek hover terang -->
          <button class="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center backdrop-blur-md transition-colors shrink-0">
            <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Bento Item 2: Widget Total Pegawai (White Theme) -->
      <!-- Kartu standar dengan latar putih, border tipis, dan shadow samar -->
      <div class="col-span-1 row-span-1 bg-white rounded-3xl p-5 border border-gray-100 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
        
        <!-- Header widget: Judul dan Ikon -->
        <div class="flex justify-between items-start">
          <div class="text-gray-500 font-medium text-sm">Total Pegawai</div>
          <!-- Ikon pengguna dibungkus kotak melengkung dengan warna latar belakang Teal transparan (opacity 10%) -->
          <div class="w-10 h-10 rounded-xl bg-amos-primary/10 text-amos-primary flex items-center justify-center">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
        </div>
        
        <!-- Bagian angka utama -->
        <div>
          <!-- Menampilkan total pegawai secara dinamis -->
          <div class="text-3xl font-bold text-gray-900 mt-2">{{ totalPegawai }} <span class="text-lg font-medium text-gray-400">Orang</span></div>
        </div>
      </div>

      <!-- Bento Item 3: Widget Kehadiran Hari Ini -->
      <!-- Menampilkan grafik ringkasan berupa lingkaran (Progress Ring) -->
      <div class="col-span-1 row-span-1 bg-white rounded-3xl p-5 border border-gray-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-shadow">
        
        <!-- Teks informasi di sebelah kiri -->
        <div class="flex flex-col justify-between h-full py-1">
          <div class="text-gray-500 font-medium text-sm">Hadir Hari Ini</div>
          <div>
            <!-- Persentase kehadiran hari ini -->
            <div class="text-3xl font-bold text-gray-900">{{ attendanceRate }}%</div>
            <!-- Jumlah hadir per total pegawai -->
            <div class="text-sm font-medium text-gray-400 mt-1">{{ presentToday }} / {{ totalPegawai }}</div>
          </div>
        </div>
        
        <!-- Lingkaran Progress (SVG buatan sendiri yang digambar menggunakan sintaks 'path') -->
        <div class="relative w-20 h-20 shrink-0">
          <!-- viewBox="0 0 36 36" adalah ukuran standar untuk rasio lingkaran matematika yang sempurna -->
          <!-- -rotate-90 memutar lingkaran agar titik mulainya (0%) berada tepat di posisi jam 12 atas -->
          <svg class="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            <!-- Lingkaran dasar (jalur abu-abu) -->
            <path class="text-gray-100" stroke-width="4" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <!-- Lingkaran indikator (jalur Teal). stroke-dasharray diikat secara dinamis ke computed property -->
            <path class="text-amos-primary animate-[spin_1.5s_ease-out]" :stroke-dasharray="attendanceDashArray" stroke-width="4" stroke-linecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
          </svg>
          <!-- Ikon centang absolut yang diletakkan tepat di tengah (inset-0) lingkaran -->
          <div class="absolute inset-0 flex items-center justify-center text-amos-primary">
            <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
          </div>
        </div>
      </div>

      <!-- Bento Item 4: Trend Kehadiran Harian (Data dari backend: PeriodStats) -->
      <!-- 'lg:row-span-2' membuatnya tinggi. 'lg:col-span-3' membuatnya memakan lebar 3 kolom. -->
      <div class="col-span-1 lg:col-span-3 lg:row-span-2 bg-white rounded-3xl p-5 border border-gray-100 shadow-sm flex flex-col">
        
        <!-- Header area chart dengan judul -->
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-lg font-bold text-gray-900">Trend Kehadiran 30 Hari Terakhir</h3>
          <div class="text-sm text-gray-500 font-medium bg-gray-50 px-3 py-1 rounded-lg">
            {{ stats?.period?.start_date }} s/d {{ stats?.period?.end_date }}
          </div>
        </div>
        
        <!-- Render grafik batang sederhana menggunakan CSS Grid berdasarkan DailyStats -->
        <div v-if="stats?.period?.daily_stats?.length" class="flex-1 flex items-end gap-2 overflow-x-auto custom-scrollbar pb-2 pt-8">
          <!-- Looping setiap hari -->
          <div 
            v-for="(day, idx) in stats.period.daily_stats" 
            :key="idx"
            class="flex flex-col items-center gap-2 group flex-1 min-w-[32px]"
          >
            <!-- Batang grafik (Tinggi dihitung dari persentase hadir terhadap total pegawai, max 100%) -->
            <div 
              class="w-full bg-amos-primary/20 hover:bg-amos-primary/80 rounded-t-md transition-colors relative"
              :style="{ height: `${totalPegawai > 0 ? (day.present / totalPegawai) * 100 : 0}%`, minHeight: '4px' }"
            >
              <!-- Tooltip melayang saat di-hover -->
              <div class="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-10">
                {{ day.present }} Hadir ({{ day.date.slice(-2) }})
              </div>
            </div>
            <!-- Label Tanggal (Hanya ambil tanggalnya saja YYYY-MM-DD -> DD) -->
            <span class="text-[10px] text-gray-400 font-medium">{{ day.date.slice(-2) }}</span>
          </div>
        </div>
        
        <!-- Pesan kosong jika tidak ada data -->
        <div v-else class="flex-1 bg-gray-50/50 rounded-2xl border border-gray-100 border-dashed flex items-center justify-center text-gray-400 font-medium">
          Belum ada data rekaman harian
        </div>
      </div>

      <!-- Bento Item 5: Kehadiran per Departemen (Data dari backend: DepartmentStats) -->
      <!-- 'lg:row-span-2' membuatnya menjulang ke bawah, pas di sebelah area chart -->
      <div class="col-span-1 lg:row-span-2 bg-white rounded-3xl p-5 border border-gray-100 shadow-sm flex flex-col">
        <h3 class="text-lg font-bold text-gray-900 mb-4">Per Departemen</h3>
        
        <!-- Daftar departemen. 'overflow-y-auto' memungkinkannya digulir jika isinya terlalu banyak -->
        <div v-if="stats?.department_stats?.length" class="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-4">
          
          <!-- Looping departemen asli dari backend -->
          <div 
            v-for="(dept, index) in stats.department_stats" 
            :key="index"
            class="flex flex-col gap-1.5 border-b border-gray-50 pb-3 last:border-0"
          >
            <div class="flex justify-between items-end">
              <p class="text-sm font-bold text-gray-800 truncate">{{ dept.department }}</p>
              <p class="text-xs text-gray-500 font-medium">{{ dept.present }} / {{ dept.total }}</p>
            </div>
            
            <!-- Progress bar kecil per departemen -->
            <div class="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div 
                class="h-full bg-amos-primary rounded-full"
                :style="{ width: `${dept.total > 0 ? (dept.present / dept.total) * 100 : 0}%` }"
              ></div>
            </div>
            
            <div class="text-[10px] text-gray-400">
              <span v-if="dept.late > 0" class="text-red-400 font-medium">{{ dept.late }} Terlambat</span>
              <span v-else>Tepat Waktu Semua</span>
            </div>
          </div>

        </div>
        
        <!-- Pesan jika departemen kosong -->
        <div v-else class="flex-1 flex items-center justify-center text-sm text-gray-400 font-medium text-center">
          Tidak ada data departemen
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
// Mengimpor fungsi dasar Vue
import { ref, onMounted, computed } from 'vue'
// Mengimpor auth store untuk mengambil data sesi pengguna
import { useAuthStore } from '../../stores/auth'
// Mengimpor instance axios untuk memanggil API
import api from '../../api/axios'

// Inisialisasi store autentikasi
const authStore = useAuthStore()

// State reaktif untuk menyimpan data statistik dari backend
const stats = ref(null)
// State loading untuk menunjukkan status pengambilan data
const isLoading = ref(true)

// onMounted dijalankan otomatis saat komponen selesai dirender
onMounted(async () => {
  try {
    // Memanggil endpoint backend untuk mendapatkan metrik dashboard
    const res = await api.get('/reports/stats')
    // Menyimpan payload data ke state
    stats.value = res.data.data
  } catch (error) {
    console.error("Gagal mengambil data statistik", error)
  } finally {
    // Matikan indikator loading
    isLoading.value = false
  }
})

// Computed Properties: Variabel yang nilainya akan otomatis terupdate jika 'stats.value' berubah.
// Sangat berguna untuk mencegah error "undefined" karena menggunakan fallback '|| 0' jika data belum tiba.
const totalPegawai = computed(() => stats.value?.today?.total_employees || 0)
const presentToday = computed(() => stats.value?.today?.present || 0)
const attendanceRate = computed(() => stats.value?.today?.attendance_rate || 0)

// Mengolah angka persentase kehadiran menjadi string format "nilai, 100" untuk dipakai di elemen SVG <path>
const attendanceDashArray = computed(() => {
  // Misalnya attendanceRate = 92, maka akan mengembalikan string "92, 100"
  return `${attendanceRate.value}, 100`
})
</script>
