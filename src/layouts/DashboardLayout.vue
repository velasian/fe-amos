<template>
  <div class="h-screen w-screen overflow-hidden flex items-center justify-center bg-[#021112]">
    <!-- Scaled Wrapper (80% visually means 125% actual size to fill screen) -->
    <div class="w-[125vw] h-[125vh] origin-center scale-[0.8] flex font-sans select-none shrink-0 bg-gradient-to-b from-[#031A1C] via-[#0A4D52] to-[#031A1C]">
      
      <!-- Sidebar -->
      <aside class="w-[280px] h-full flex flex-col pt-8 pb-6 px-4">
        
        <!-- Top Section: Logo -->
        <div class="flex items-center gap-3 px-4 mb-8 shrink-0">
          <img src="../assets/logo_amos.png" alt="AMOS Logo" class="h-8 w-8 object-contain" />
          <span class="text-white text-2xl font-bold tracking-wide">AMOS</span>
        </div>

        <!-- Navigation (Fills remaining space) -->
        <nav class="flex-1 flex flex-col gap-1 overflow-y-auto pr-2 custom-scrollbar min-h-0">
          <span class="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2 px-4">Menu</span>
          
          <template v-for="item in menuItems" :key="item.name">
            
            <!-- Jika Menu Memiliki Sub-menu (Dropdown) -->
            <div v-if="item.subItems" class="flex flex-col gap-1">
              <button 
                @click="item.isExpanded = !item.isExpanded"
                class="flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium transition-all group shrink-0"
                :class="item.subItems.some(sub => isActive(sub.path)) ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'"
              >
                <div class="flex items-center gap-3">
                  <div :class="[item.subItems.some(sub => isActive(sub.path)) ? 'text-amos-primary' : 'text-gray-400 group-hover:text-white']">
                    <span v-html="item.icon" class="w-5 h-5 block"></span>
                  </div>
                  <span>{{ item.name }}</span>
                </div>
                <!-- Panah Dropdown -->
                <svg :class="['w-4 h-4 transition-transform duration-300', item.isExpanded ? 'rotate-180' : '']" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              <!-- Daftar Sub-menu -->
              <transition 
                enter-active-class="transition-[max-height,opacity] duration-300 ease-in-out overflow-hidden" 
                enter-from-class="max-h-0 opacity-0" 
                enter-to-class="max-h-40 opacity-100" 
                leave-active-class="transition-[max-height,opacity] duration-300 ease-in-out overflow-hidden" 
                leave-from-class="max-h-40 opacity-100" 
                leave-to-class="max-h-0 opacity-0"
              >
                <div v-show="item.isExpanded" class="flex flex-col gap-1 pl-12 pr-4 py-1">
                  <template v-for="sub in item.subItems" :key="sub.name">
                    
                    <!-- Sub-menu Coming Soon -->
                    <div v-if="sub.comingSoon" class="flex items-center justify-between py-2 text-xs font-medium text-gray-500 cursor-not-allowed opacity-60">
                      <span>{{ sub.name }}</span>
                      <span class="text-[8px] bg-gray-800 text-gray-400 px-1.5 py-0.5 rounded-md border border-gray-700">Soon</span>
                    </div>

                    <!-- Sub-menu Aktif -->
                    <router-link 
                      v-else
                      :to="sub.path"
                      class="flex items-center justify-between py-2 text-xs font-medium transition-colors"
                      :class="isActive(sub.path) ? 'text-white' : 'text-gray-400 hover:text-white'"
                    >
                      <span class="relative">
                        <!-- Dot indikator menu aktif -->
                        <span v-if="isActive(sub.path)" class="absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-amos-primary rounded-full"></span>
                        {{ sub.name }}
                      </span>
                    </router-link>
                  </template>
                </div>
              </transition>
            </div>

            <!-- Jika Menu Berdiri Sendiri (Tanpa Sub-menu) -->
            <template v-else>
              <!-- If coming soon, render as div instead of router-link to prevent routing -->
              <div 
                v-if="item.comingSoon"
                class="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium text-gray-500 cursor-not-allowed opacity-60 shrink-0"
              >
                <div class="text-gray-500">
                  <span v-html="item.icon" class="w-5 h-5 block"></span>
                </div>
                <span>{{ item.name }}</span>
                <span class="ml-auto text-[9px] bg-gray-800 text-gray-400 px-2 py-0.5 rounded-full border border-gray-700">
                  Soon
                </span>
              </div>

              <!-- Active Nav Link -->
              <router-link 
                v-else
                :to="item.path"
                class="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all group shrink-0"
                :class="isActive(item.path) ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'"
              >
                <div :class="[isActive(item.path) ? 'text-amos-primary' : 'text-gray-400 group-hover:text-white']">
                  <span v-html="item.icon" class="w-5 h-5 block"></span>
                </div>
                <span>{{ item.name }}</span>
              </router-link>
            </template>
          </template>
        </nav>

        <!-- Bottom Section: User -->
        <div class="mt-4 shrink-0">
          <div class="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-2xl border border-white/10 group hover:bg-white/10 transition-colors cursor-pointer relative" @click.stop="toggleUserMenu">
          <div class="w-10 h-10 rounded-full bg-amos-primary flex items-center justify-center text-white font-bold shrink-0 shadow-lg border border-white/20">
            {{ userInitials }}
          </div>
          <div class="flex flex-col overflow-hidden">
            <span class="text-white text-sm font-medium truncate">{{ authStore.user?.nama_lengkap || 'Admin AMOS' }}</span>
            <span class="text-gray-400 text-xs truncate">{{ authStore.user?.nrp || authStore.user?.email || '#admin-1' }}</span>
          </div>
          
          <!-- User Menu Dropdown -->
          <transition name="fade-scale">
            <div v-if="showUserMenu" class="absolute bottom-[calc(100%+12px)] left-0 w-full bg-amos-darker rounded-2xl shadow-2xl border border-white/10 overflow-hidden z-50 flex flex-col origin-bottom cursor-default" @click.stop>
              
              <!-- Profile Header inside Popup -->
              <div class="p-5 border-b border-white/5 flex flex-col items-center gap-3 relative overflow-hidden">
                <!-- Abstract background decoration -->
                <div class="absolute top-0 left-0 w-full h-16 bg-gradient-to-b from-white/5 to-transparent"></div>
                
                <div class="w-16 h-16 rounded-full bg-amos-primary flex items-center justify-center text-white text-2xl font-bold shadow-lg border-[3px] border-amos-darker relative z-10">
                  {{ userInitials }}
                </div>
                
                <div class="text-center w-full relative z-10 mt-1">
                  <div class="text-white text-base font-bold truncate px-2">{{ authStore.user?.nama_lengkap || 'Admin AMOS' }}</div>
                  <div class="text-gray-400 text-xs truncate mt-0.5 px-2">{{ authStore.user?.email || 'admin@amos.com' }}</div>
                  <div v-if="authStore.user?.nrp" class="text-amos-primary text-[10px] uppercase font-bold tracking-widest mt-2 bg-amos-primary/10 inline-block px-3 py-1 rounded-lg border border-amos-primary/20">
                    NRP: {{ authStore.user?.nrp }}
                  </div>
                </div>
              </div>

              <!-- Menu Actions -->
              <div class="p-2">
                <button @click.stop="handleLogout" class="w-full text-left px-3 py-2.5 rounded-xl text-red-400 hover:bg-red-400/10 hover:text-red-300 text-sm font-medium flex items-center gap-3 transition-colors">
                  <svg class="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Keluar dari Sistem
                </button>
              </div>
            </div>
          </transition>
        </div>
      </div>
      
    </aside>

    <!-- Main Content Area -->
    <main class="flex-1 h-full py-4 pr-4 pl-0">
      <div class="w-full h-full bg-[#F9FAFB] rounded-2xl shadow-2xl overflow-hidden relative flex flex-col">
        
        <!-- Header Top Bar (Lebih ramping dengan h-16) -->
        <header class="h-16 flex items-center justify-between px-6 bg-white border-b border-gray-100 shrink-0 z-10 relative overflow-hidden">
          
          <!-- Dekorasi latar belakang (Aksen pudar untuk menghias header yang kosong) -->
          <div class="absolute inset-0 bg-gradient-to-r from-transparent via-amos-primary/[0.02] to-transparent pointer-events-none"></div>

          <!-- Bagian Kiri: Judul Halaman Fungsional -->
          <div class="flex flex-col justify-center relative z-10">
            <!-- Judul utama dengan font lebih tegas -->
            <h2 class="text-xl font-extrabold text-gray-900 tracking-tight leading-none">{{ currentRouteName }}</h2>
            <!-- Subtitle fungsional singkat berdasarkan halaman -->
            <p class="text-[11px] font-medium text-gray-400 mt-1">Sistem Informasi SDM AMOS</p>
          </div>
          
          <!-- Ruang kosong di tengah (Flex 1) otomatis memisahkan Kiri dan Kanan -->
          <div class="flex-1"></div>
          
          <!-- Bagian Kanan: Jam & Notifikasi -->
          <div class="flex items-center gap-4 relative z-10">
            
            <!-- Jam Real-time -->
            <div class="hidden sm:flex flex-col items-end mr-1">
              <span class="text-sm font-bold text-gray-900 leading-none">{{ currentTime }}</span>
              <span class="text-[10px] text-gray-500 font-medium mt-0.5">{{ currentDate }}</span>
            </div>

            <!-- Batas pemisah vertikal -->
            <div class="hidden sm:block w-px h-8 bg-gray-100"></div>

            <!-- Tombol Notifikasi (Lonceng) dengan ukuran sedikit lebih kecil agar proporsional dengan header baru -->
            <button class="relative w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 hover:text-amos-primary hover:bg-amos-primary/10 transition-colors shadow-sm border border-gray-100 shrink-0 group">
              <svg class="w-4 h-4 group-hover:animate-wiggle" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <!-- Indikator Unread -->
              <span class="absolute top-2 right-2 w-2 h-2 bg-red-500 border-2 border-white rounded-full animate-pulse"></span>
            </button>
            
          </div>
        </header>

        <!-- Router View / Page Content -->
        <div class="flex-1 overflow-y-auto p-6 custom-scrollbar flex flex-col">
          <router-view v-slot="{ Component, route }">
            <transition name="page-fade" mode="out-in">
              <!-- Menambahkan :key='route.path' sangat PENTING! 
                   Ini memaksa Vue untuk menghancurkan & membuat ulang komponen 
                   saat berpindah antar halaman yang menggunakan komponen yang sama (misal ComingSoonView),
                   sehingga mencegah layar menjadi blank putih (crash transisi). -->
              <component :is="Component" :key="route.path" class="flex-1" />
            </transition>
          </router-view>
        </div>

      </div>
    </main>

    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRoute, useRouter } from 'vue-router'

const authStore = useAuthStore()
const route = useRoute()
const router = useRouter()

const showUserMenu = ref(false)

const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value
}

// Close user menu when clicking outside
const closeUserMenu = (e) => {
  if (showUserMenu.value) showUserMenu.value = false
}

// Variabel reaktif untuk Jam Live
const currentTime = ref('')
const currentDate = ref('')
let timer // Menyimpan ID interval agar bisa dibersihkan nanti

// Fungsi untuk memperbarui string waktu setiap detik
const updateTime = () => {
  const now = new Date()
  // Format Waktu: 05:36:13
  currentTime.value = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  // Format Tanggal: Kamis, 14 Mei 2026
  currentDate.value = now.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

onMounted(() => {
  // Menambahkan listener untuk menutup menu user saat klik sembarang tempat
  document.addEventListener('click', closeUserMenu)
  // Memulai Jam
  updateTime()
  timer = setInterval(updateTime, 1000)

  // Buka otomatis menu dropdown jika salah satu submenu di dalamnya sedang aktif
  menuItems.value.forEach(item => {
    if (item.subItems && item.subItems.some(sub => isActive(sub.path))) {
      item.isExpanded = true
    }
  })
})

onUnmounted(() => {
  // Membersihkan memori (listener dan interval) saat berpindah halaman agar browser tidak lemot
  document.removeEventListener('click', closeUserMenu)
  clearInterval(timer)
})

const handleLogout = async () => {
  showUserMenu.value = false
  await authStore.logout()
}

const isActive = (path) => {
  if (path === '/') {
    return route.path === '/'
  }
  return route.path === path || route.path.startsWith(path + '/')
}

const currentRouteName = computed(() => {
  // Mencari nama rute yang aktif, baik di menu utama maupun di dalam submenu
  for (const item of menuItems.value) {
    if (item.path && isActive(item.path)) return item.name
    if (item.subItems) {
      const sub = item.subItems.find(s => isActive(s.path))
      if (sub) return sub.name
    }
  }
  return route.name || 'Dashboard'
})

const userInitials = computed(() => {
  const name = authStore.user?.nama_lengkap || 'Admin'
  return name.charAt(0).toUpperCase()
})

const menuItems = ref([
  {
    name: 'Ringkasan',
    path: '/',
    icon: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>`,
    comingSoon: false
  },
  {
    name: 'Kepegawaian',
    icon: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>`,
    isExpanded: false,
    subItems: [
      { name: 'Data Pegawai', path: '/pegawai', comingSoon: false },
      { name: 'MCU', path: '/mcu', comingSoon: false },
      { name: 'Cuti', path: '/cuti', comingSoon: true },
      { name: 'Slip Gaji', path: '/slip-gaji', comingSoon: true }
    ]
  },
  {
    name: 'Kehadiran',
    icon: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    isExpanded: false,
    subItems: [
      { name: 'Rekapitulasi', path: '/kehadiran', comingSoon: true },
      { name: 'NFC System', path: '/nfc', comingSoon: true }
    ]
  },
  {
    name: 'Pengumuman',
    path: '/pengumuman',
    icon: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-3.14 8.167-7.218A1.002 1.002 0 0118 0a1 1 0 011 1v12a1 1 0 01-1 1 1 1 0 01-.986-.827A8.001 8.001 0 0010.5 6.818v7.364a8.001 8.001 0 007.514-6.49M5.436 13.683L4.147 9.851a1.76 1.76 0 00-3.351-.013L0 13.683m5.436 0H0"/></svg>`,
    comingSoon: true
  },
  {
    name: 'Master Data',
    path: '/master',
    icon: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/></svg>`,
    comingSoon: false
  },
  {
    name: 'Pengguna',
    path: '/pengguna',
    icon: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>`,
    comingSoon: false
  },
  {
    name: 'RBAC',
    path: '/rbac',
    icon: `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`,
    comingSoon: false
  }
])
</script>

<style scoped>
.fade-scale-enter-active,
.fade-scale-leave-active {
  transition: all 0.2s ease;
}
.fade-scale-enter-from,
.fade-scale-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(10px);
}

.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.page-fade-enter-from {
  opacity: 0;
  transform: translateX(-20px);
}
.page-fade-leave-to {
  opacity: 0;
  transform: translateX(20px);
}

.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
}
.custom-scrollbar:hover::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
}

/* For main content scrollbar (darker thumb) */
main .custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.1);
}
main .custom-scrollbar:hover::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
}
</style>
