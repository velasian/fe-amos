<template>
  <div class="space-y-6 animate-fade-in">
    <!-- Statistik Ringkasan -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <!-- Total Pegawai -->
      <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition-shadow">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
            <PhUsers :size="20" weight="duotone" />
          </div>
          <span class="text-sm font-semibold text-slate-500">Total Pegawai</span>
        </div>
        <p class="text-3xl font-black text-slate-800">{{ employees.length }}</p>
      </div>
      <!-- NFC Terdaftar -->
      <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition-shadow">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
            <PhCheck :size="20" weight="bold" />
          </div>
          <span class="text-sm font-semibold text-slate-500">NFC Terdaftar</span>
        </div>
        <p class="text-3xl font-black text-teal-700">{{ nfcRegisteredCount }}</p>
      </div>
      <!-- Belum Terdaftar -->
      <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition-shadow">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <PhWarning :size="20" weight="duotone" />
          </div>
          <span class="text-sm font-semibold text-slate-500">Belum Terdaftar</span>
        </div>
        <p class="text-3xl font-black text-amber-700">{{ nfcUnregisteredCount }}</p>
      </div>
      <!-- Antrean Kartu -->
      <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
        <div v-if="scannedCards.length > 0" class="absolute top-3 right-3 w-3 h-3 bg-rose-500 rounded-full animate-ping"></div>
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <PhIdentificationCard :size="20" weight="duotone" />
          </div>
          <span class="text-sm font-semibold text-slate-500">Antrean Kartu</span>
        </div>
        <p class="text-3xl font-black" :class="scannedCards.length > 0 ? 'text-rose-600' : 'text-slate-800'">{{ scannedCards.length }}</p>
      </div>
    </div>

    <!-- Tabs Navigation & Status -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 gap-3 sm:gap-0">
      <div class="flex overflow-x-auto hide-scrollbar">
        <button 
          @click="activeTab = 'registrasi'"
        class="px-6 py-3 text-sm font-semibold border-b-2 transition-colors flex items-center gap-2"
        :class="activeTab === 'registrasi' ? 'border-teal-500 text-teal-600' : 'border-transparent text-slate-500 hover:text-slate-700'"
      >
        <PhIdentificationCard :size="18" :weight="activeTab === 'registrasi' ? 'bold' : 'regular'" />
        Registrasi Kartu
        <span v-if="nfcUnregisteredCount > 0" class="ml-1 px-2 py-0.5 text-[10px] font-black rounded-full bg-amber-100 text-amber-700">{{ nfcUnregisteredCount }}</span>
      </button>
      <button 
        @click="activeTab = 'perangkat'"
        class="px-6 py-3 text-sm font-semibold border-b-2 transition-colors flex items-center gap-2"
        :class="activeTab === 'perangkat' ? 'border-teal-500 text-teal-600' : 'border-transparent text-slate-500 hover:text-slate-700'"
      >
          <PhCpu :size="18" :weight="activeTab === 'perangkat' ? 'bold' : 'regular'" />
          Perangkat IoT
          <span class="ml-1 px-2 py-0.5 text-[10px] font-black rounded-full bg-slate-100 text-slate-600">{{ devices.length }}</span>
        </button>
      </div>

      <!-- Status Koneksi SSE -->
      <div class="flex justify-start sm:justify-end pb-2 sm:pb-0">
        <div 
          class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold transition-all shadow-sm bg-white mb-2 sm:mb-0 sm:mr-2"
          :class="connectionStatusColor"
        >
          <div class="w-2 h-2 rounded-full" :class="connectionStatusDotColor"></div>
          {{ isConnected ? 'Terhubung' : (connectionError ? 'Terputus' : 'Menghubungkan...') }}
        </div>
      </div>
    </div>

    <!-- TAB 1: REGISTRASI KARTU -->
    <div v-if="activeTab === 'registrasi'" class="animate-fade-in-up space-y-6">
      
      <!-- Banner Antrean Kartu (Hanya muncul jika ada kartu nganggur) -->
      <transition name="fade">
        <div v-if="scannedCards.length > 0" class="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-5 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between shadow-sm gap-4">
          <div class="flex items-center gap-4">
            <div class="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center shrink-0 shadow-sm relative">
              <PhIdentificationCard :size="24" weight="fill" />
              <div class="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 text-white text-[10px] font-black rounded-full flex items-center justify-center shadow">{{ scannedCards.length }}</div>
            </div>
            <div>
              <h3 class="font-bold text-amber-800 text-base">{{ scannedCards.length }} Kartu Tak Dikenal Terdeteksi</h3>
              <p class="text-sm text-amber-700 mt-0.5">Tap oleh pegawai di mesin NFC tapi UID belum terdaftar. Klik <b>"Tautkan NFC"</b> pada pegawai untuk memakai kartu ini.</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <!-- Tampilkan preview UID kartu pertama -->
            <div class="hidden sm:flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-amber-200 text-xs font-mono text-amber-800">
              <PhWaveform :size="14" weight="bold" class="text-amber-500" />
              {{ scannedCards[0]?.nfc_uid }}
            </div>
            <button @click="scannedCards = []" class="text-sm font-bold text-amber-600 hover:text-amber-800 px-4 py-2 rounded-xl hover:bg-amber-100 transition-colors whitespace-nowrap border border-amber-200 bg-white/70">
              Bersihkan
            </button>
          </div>
        </div>
      </transition>

      <!-- Main: Daftar Pegawai -->
      <div class="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 class="text-lg font-bold text-slate-800 flex items-center gap-2">
              <PhIdentificationCard :size="22" weight="duotone" class="text-teal-600" />
              Daftar Pegawai & Akses NFC
            </h2>
            <p class="text-sm text-slate-500 mt-1">Klik tombol aksi pada pegawai untuk mengelola kartu NFC mereka.</p>
          </div>
          <div class="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <div class="w-full sm:w-48">
              <BaseSelect 
                v-model="nfcFilter"
                :options="[
                  { value: 'all', label: 'Semua Status' },
                  { value: 'registered', label: 'Sudah Punya NFC' },
                  { value: 'unregistered', label: 'Belum Punya NFC' }
                ]"
              />
            </div>
            <div class="w-full sm:w-64">
              <AmosInput v-model="searchQuery" placeholder="Cari nama atau NRP..." icon="PhMagnifyingGlass" />
            </div>
          </div>
        </div>

        <div class="overflow-x-auto border border-slate-100 rounded-xl relative min-h-[400px]">
          <!-- Loading Overlay -->
          <div v-if="isLoadingEmployees" class="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex items-center justify-center">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"></div>
          </div>

          <table class="w-full text-sm text-left">
            <thead class="text-xs text-slate-500 bg-slate-50 uppercase sticky top-0 z-[1] shadow-sm shadow-slate-100/50">
               <tr>
                 <th class="px-6 py-4 font-semibold text-center w-16">No</th>
                 <th class="px-6 py-4 font-semibold">Pegawai</th>
                 <th class="px-6 py-4 font-semibold">Kartu NFC</th>
                 <th class="px-6 py-4 font-semibold text-right">Aksi</th>
               </tr>
            </thead>
            <tbody>
               <tr v-for="(emp, idx) in paginatedEmployees" :key="emp.id" class="border-b border-slate-50 hover:bg-slate-50/50 transition-colors group">
                  <td class="px-6 py-4 text-center text-slate-400 font-medium text-xs">{{ (currentPage - 1) * itemsPerPage + idx + 1 }}</td>
                  <td class="px-6 py-4">
                    <div class="flex items-center gap-3">
                      <!-- Avatar dengan inisial -->
                      <div class="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black shrink-0"
                           :class="emp.nfc_uid ? 'bg-teal-100 text-teal-700' : 'bg-slate-100 text-slate-500'">
                        {{ getInitials(emp.name) }}
                      </div>
                      <div>
                        <p class="font-bold text-slate-800 group-hover:text-teal-700 transition-colors">{{ emp.name }}</p>
                        <p class="text-xs text-slate-500 font-mono mt-0.5">{{ emp.nrp }}</p>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4">
                    <div v-if="emp.nfc_uid" class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-teal-50 text-teal-700 text-xs font-bold border border-teal-100">
                      <div class="w-2 h-2 rounded-full bg-teal-500"></div>
                      <span class="font-mono tracking-wide">{{ emp.nfc_uid }}</span>
                    </div>
                    <div v-else class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 text-slate-400 text-xs font-semibold border border-slate-200 border-dashed">
                      <div class="w-2 h-2 rounded-full bg-slate-300"></div>
                      Belum ditautkan
                    </div>
                  </td>
                  <td class="px-6 py-4 text-right">
                    <div class="flex items-center justify-end gap-2">
                      <AmosButton 
                        @click="openAssignModal(emp)" 
                        size="sm" 
                        :variant="emp.nfc_uid ? 'outline' : 'primary'"
                      >
                        <template #icon><PhLink :size="14" weight="bold" /></template>
                        {{ emp.nfc_uid ? 'Ubah' : 'Tautkan NFC' }}
                      </AmosButton>
                      <button 
                        v-if="emp.nfc_uid" 
                        @click="confirmUnlink(emp)" 
                        class="p-2 text-slate-400 hover:text-rose-600 bg-slate-50 hover:bg-rose-50 rounded-lg transition-colors border border-transparent hover:border-rose-100" 
                        title="Lepaskan NFC"
                      >
                        <PhTrash :size="16" weight="bold" />
                      </button>
                    </div>
                  </td>
               </tr>
               <tr v-if="filteredEmployees.length === 0 && !isLoadingEmployees">
                 <td colspan="4" class="px-6 py-16 text-center">
                   <div class="flex flex-col items-center justify-center">
                     <div class="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                       <PhMagnifyingGlass :size="28" class="text-slate-300" />
                     </div>
                     <p class="font-semibold text-slate-600 mb-1">Tidak Ada Hasil</p>
                     <p class="text-sm text-slate-400">Coba kata kunci lain untuk pencarian Anda.</p>
                   </div>
                 </td>
               </tr>
            </tbody>
          </table>

          <!-- Pagination -->
          <div v-if="totalPages > 1" class="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/50 rounded-b-xl">
            <p class="text-xs text-slate-500 font-medium">
              Menampilkan <span class="font-bold text-slate-700">{{ (currentPage - 1) * itemsPerPage + 1 }}</span> - 
              <span class="font-bold text-slate-700">{{ Math.min(currentPage * itemsPerPage, filteredEmployees.length) }}</span> 
              dari <span class="font-bold text-slate-700">{{ filteredEmployees.length }}</span> hasil
            </p>
            <div class="flex items-center gap-1">
              <button 
                @click="goToPage(currentPage - 1)" 
                :disabled="currentPage === 1"
                class="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-white hover:text-teal-600 disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-slate-500 transition-colors"
              >
                <PhCaretLeft :size="14" weight="bold" />
              </button>
              
              <!-- Tampilkan maksimal 5 halaman terdekat -->
              <template v-for="page in visiblePages" :key="page">
                <button 
                  v-if="page !== '...'"
                  @click="goToPage(page)"
                  class="w-8 h-8 flex items-center justify-center rounded-lg text-sm font-semibold transition-colors"
                  :class="currentPage === page ? 'bg-teal-500 text-white shadow-sm' : 'border border-slate-200 text-slate-600 hover:bg-white hover:border-teal-300 hover:text-teal-600'"
                >
                  {{ page }}
                </button>
                <span v-else class="w-8 h-8 flex items-center justify-center text-slate-400 text-sm">...</span>
              </template>

              <button 
                @click="goToPage(currentPage + 1)" 
                :disabled="currentPage === totalPages"
                class="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-white hover:text-teal-600 disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-slate-500 transition-colors"
              >
                <PhCaretRight :size="14" weight="bold" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- TAB 2: PERANGKAT IOT -->
    <div v-else-if="activeTab === 'perangkat'" class="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm animate-fade-in-up">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h2 class="text-lg font-bold text-slate-800">Manajemen Perangkat IoT</h2>
          <p class="text-sm text-slate-500">Daftar mesin absen NFC yang terhubung ke sistem.</p>
        </div>
        <AmosButton @click="openAddModal">
          <template #icon><PhPlus :size="16" weight="bold" /></template>
          Tambah Perangkat
        </AmosButton>
      </div>

      <div class="overflow-x-auto border border-slate-100 rounded-xl relative min-h-[200px]">
        <!-- Loading Overlay -->
        <div v-if="isLoadingDevices" class="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex items-center justify-center">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"></div>
        </div>

        <table class="w-full text-sm text-left">
          <thead class="text-xs text-slate-500 bg-slate-50 uppercase">
            <tr>
              <th class="px-6 py-4 font-semibold text-center w-16">No</th>
              <th class="px-6 py-4 font-semibold">Nama Perangkat</th>
              <th class="px-6 py-4 font-semibold">API Key</th>
              <th class="px-6 py-4 font-semibold">Job Site</th>
              <th class="px-6 py-4 font-semibold">Status</th>
              <th class="px-6 py-4 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(dev, index) in devices" :key="dev.id" class="border-b border-slate-50 hover:bg-slate-50/50">
              <td class="px-6 py-4 text-center text-slate-500">{{ index + 1 }}</td>
              <td class="px-6 py-4 font-bold text-slate-800">{{ dev.name }}</td>
              <td class="px-6 py-4 font-mono text-xs text-slate-600 bg-slate-50/50 border border-slate-100 rounded px-2 relative group">
                <div class="flex items-center gap-2">
                  <span class="select-all">{{ visibleApiKeys.has(dev.id) ? dev.api_key : 'iot_' + '*'.repeat(16) + dev.api_key.slice(-4) }}</span>
                  <button @click="toggleApiKey(dev.id)" class="text-slate-400 hover:text-amos-primary transition-colors focus:outline-none" title="Toggle API Key visibility">
                    <svg v-if="visibleApiKeys.has(dev.id)" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>
                    <svg v-else class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.543 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  </button>
                </div>
              </td>
              <td class="px-6 py-4 text-slate-800 font-medium">{{ getJobSiteName(dev.job_site_id) }}</td>
              <td class="px-6 py-4">
                <span v-if="dev.is_active" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-semibold">
                  <div class="w-1.5 h-1.5 rounded-full bg-teal-500"></div> Aktif
                </span>
                <span v-else class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-semibold">
                  <div class="w-1.5 h-1.5 rounded-full bg-rose-500"></div> Nonaktif
                </span>
              </td>
              <td class="px-6 py-4 text-right">
                <div class="flex items-center justify-end gap-2">
                  <button @click="openEditModal(dev)" class="p-1.5 text-slate-400 hover:text-amos-primary bg-slate-50 hover:bg-teal-50 rounded-lg transition-colors" title="Edit">
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                  </button>
                  <button @click="deleteDevice(dev.id)" class="p-1.5 text-slate-400 hover:text-rose-600 bg-slate-50 hover:bg-rose-50 rounded-lg transition-colors" title="Hapus">
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="devices.length === 0 && !isLoadingDevices">
              <td colspan="5" class="px-6 py-8 text-center text-slate-500">
                Belum ada perangkat terdaftar.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Tambah/Edit Perangkat -->
    <AmosModal 
      :modelValue="showAddDeviceModal"
      @update:modelValue="showAddDeviceModal = $event"
      :title="isEditMode ? 'Edit Perangkat IoT' : 'Tambah Perangkat IoT'"
      width="md"
      :overflowVisible="true"
    >
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-semibold text-slate-700 mb-1.5">Nama Perangkat <span class="text-rose-500">*</span></label>
          <AmosInput v-model="newDevice.name" placeholder="Misal: Mesin Gate Depan" />
        </div>
        <div>
          <label class="block text-sm font-semibold text-slate-700 mb-1.5">Job Site / Lokasi <span class="text-slate-400 font-normal">(Opsional)</span></label>
          <BaseSelect 
            v-model="newDevice.job_site_id" 
            :options="jobSiteOptions"
            placeholder="-- Tidak Terikat Area --"
          />
          <p class="text-[11px] text-slate-400 mt-1.5">Penetapan batas area absen jika mesin ini statis (tidak berpindah).</p>
        </div>
        <div v-if="isEditMode">
          <label class="block text-sm font-semibold text-slate-700 mb-1.5">Status Perangkat</label>
          <BaseSelect 
            v-model="newDevice.is_active" 
            :options="[
              { value: true, label: 'Aktif' },
              { value: false, label: 'Nonaktif' }
            ]"
          />
        </div>
      </div>
      <template #footer>
        <div class="flex justify-end gap-3 w-full">
          <AmosButton variant="outline" @click="showAddDeviceModal = false" :disabled="isSubmittingDevice">Batal</AmosButton>
          <AmosButton @click="submitDevice" :disabled="!newDevice.name || isSubmittingDevice">
            {{ isSubmittingDevice ? 'Menyimpan...' : (isEditMode ? 'Simpan Perubahan' : 'Buat Perangkat') }}
          </AmosButton>
        </div>
      </template>
    </AmosModal>

    <!-- Modal Konfirmasi Hapus Perangkat -->
    <AmosModal 
      :modelValue="showDeleteConfirmModal"
      @update:modelValue="showDeleteConfirmModal = $event"
      title="Hapus Perangkat?"
      width="sm"
    >
      <div class="text-center pb-4">
        <div class="w-16 h-16 bg-rose-100 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h3 class="text-lg font-bold text-slate-800 mb-2">Hapus Perangkat Ini?</h3>
        <p class="text-sm text-slate-500">Perangkat ini tidak bisa lagi dipakai absensi jika dihapus. Tindakan ini tidak bisa dibatalkan.</p>
      </div>
      <template #footer>
        <div class="flex justify-end gap-3 w-full">
          <AmosButton variant="outline" @click="showDeleteConfirmModal = false">Batal</AmosButton>
          <AmosButton @click="executeDeleteDevice" class="bg-rose-500 hover:bg-rose-600 focus:ring-rose-500 border-rose-500">
            Ya, Hapus!
          </AmosButton>
        </div>
      </template>
    </AmosModal>

    <!-- Modal Smart Assign NFC -->
    <AmosModal 
      :modelValue="showAssignModal"
      @update:modelValue="closeAssignModal"
      title="Tautkan Kartu NFC"
      :maxWidth="scannedCards.length > 0 ? '4xl' : 'md'"
    >
      <div v-if="activeAssignEmployee">
        <!-- Header: Info Pegawai -->
        <div class="flex items-center gap-4 p-4 bg-slate-50 border border-slate-100 rounded-2xl mb-6">
          <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-black shrink-0"
               :class="activeAssignEmployee.nfc_uid ? 'bg-teal-100 text-teal-700' : 'bg-amber-100 text-amber-700'">
            {{ getInitials(activeAssignEmployee.name) }}
          </div>
          <div class="flex-1 min-w-0">
            <p class="font-bold text-slate-800 text-base truncate">{{ activeAssignEmployee.name }}</p>
            <p class="text-xs text-slate-500 font-mono">{{ activeAssignEmployee.nrp }}</p>
            <div v-if="activeAssignEmployee.nfc_uid" class="flex items-center gap-1.5 mt-1 text-xs text-amber-700 font-semibold">
              <PhWarning :size="14" weight="fill" class="text-amber-500" />
              Sudah punya kartu: <span class="font-mono">{{ activeAssignEmployee.nfc_uid }}</span> — akan ditimpa
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-6" :class="{'md:grid-cols-2': scannedCards.length > 0}">
          <!-- Opsi 1: Tap Langsung (Active Listening) -->
          <div class="p-8 bg-gradient-to-b from-teal-50 to-teal-50/30 border border-teal-100 rounded-3xl flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[280px]">
            <!-- Animated radar rings -->
            <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div class="w-32 h-32 rounded-full border-2 border-teal-300/30 animate-radar-ring-1"></div>
              <div class="absolute w-48 h-48 rounded-full border-2 border-teal-200/20 animate-radar-ring-2"></div>
              <div class="absolute w-64 h-64 rounded-full border-2 border-teal-100/10 animate-radar-ring-3"></div>
            </div>
            
            <div class="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg text-teal-500 mb-5 relative z-10 border-4 border-teal-100">
              <PhWifiHigh :size="36" weight="bold" class="animate-pulse" />
            </div>
            
            <h3 class="font-bold text-teal-800 text-lg mb-1.5 relative z-10">Menunggu Tap Kartu...</h3>
            <p class="text-sm text-teal-600 relative z-10 px-2 leading-relaxed max-w-sm">Tempelkan kartu NFC baru ke mesin scanner. Sistem akan langsung menautkannya secara otomatis.</p>
          </div>

          <!-- Opsi 2: Pilih dari Antrean (jika ada) -->
          <div v-if="scannedCards.length > 0" class="flex flex-col bg-slate-50 border border-slate-100 rounded-3xl p-5">
            <h4 class="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
              <PhListBullets :size="16" /> Atau Pilih dari Antrean
            </h4>
            
            <div class="space-y-2.5 max-h-[250px] overflow-y-auto custom-scrollbar pr-1">
              <div 
                v-for="card in scannedCards" 
                :key="card.id"
                @click="executeAssignNFC(activeAssignEmployee.id, card.nfc_uid)"
                class="p-4 bg-white border border-slate-200 hover:border-teal-400 hover:bg-teal-50/50 hover:shadow-md rounded-2xl cursor-pointer transition-all flex items-center justify-between group"
              >
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-teal-100 flex items-center justify-center text-slate-500 group-hover:text-teal-600 transition-colors">
                    <PhIdentificationCard :size="20" weight="fill" />
                  </div>
                  <div>
                    <p class="font-mono font-bold text-slate-800 text-sm tracking-wide">{{ card.nfc_uid }}</p>
                    <p class="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1">
                      <PhClock :size="11" />
                      {{ formatTime(card.timestamp) }}
                    </p>
                  </div>
                </div>
                <div class="bg-slate-100 text-slate-500 group-hover:bg-teal-500 group-hover:text-white px-4 py-1.5 rounded-xl text-xs font-bold transition-all group-hover:shadow-md">
                  Pilih
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AmosModal>

    <!-- Modal Sukses Pembuatan API Key -->
    <AmosModal 
      :modelValue="showApiKeyModal"
      @update:modelValue="showApiKeyModal = $event"
      title="Perangkat Berhasil Dibuat!"
      width="md"
    >
      <div class="pb-2 text-center">
        <div class="w-16 h-16 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p class="mb-4 text-sm text-slate-600">Silakan copy API Key di bawah ini dan masukkan ke kodingan ESP32 Anda.</p>
        <div class="p-3 bg-slate-100 rounded-xl border border-slate-200 font-mono text-sm break-all select-all text-left">
          {{ newApiKey }}
        </div>
        <p class="mt-4 text-xs font-bold text-rose-500">PERINGATAN: Simpan kunci ini sekarang! Kunci ini tidak akan pernah ditampilkan secara utuh lagi demi keamanan.</p>
      </div>
      <template #footer>
        <div class="flex justify-center w-full">
          <AmosButton @click="showApiKeyModal = false" class="w-full justify-center">
            Saya Sudah Copy
          </AmosButton>
        </div>
      </template>
    </AmosModal>

    <!-- Modal Konfirmasi Unlink -->
    <AmosModal 
      :modelValue="showUnlinkConfirmModal"
      @update:modelValue="showUnlinkConfirmModal = $event"
      title="Lepaskan Kartu NFC?"
      width="sm"
    >
      <div class="text-center pb-4">
        <div class="w-16 h-16 bg-rose-100 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
          <PhTrash :size="32" weight="duotone" />
        </div>
        <h3 class="text-lg font-bold text-slate-800 mb-2">Konfirmasi Pelepasan</h3>
        <p class="text-sm text-slate-500 leading-relaxed px-2">Anda akan melepaskan kartu NFC <b>{{ unlinkingEmployee?.nfc_uid }}</b> dari <b>{{ unlinkingEmployee?.name }}</b>. Kartu tersebut dapat digunakan oleh pegawai lain setelah dilepaskan.</p>
      </div>
      <template #footer>
        <div class="flex justify-end gap-3 w-full">
          <AmosButton variant="outline" @click="showUnlinkConfirmModal = false" :disabled="isSubmitting">Batal</AmosButton>
          <AmosButton @click="executeUnlinkNFC" class="bg-rose-500 hover:bg-rose-600 focus:ring-rose-500 border-rose-500" :disabled="isSubmitting">
            {{ isSubmitting ? 'Memproses...' : 'Ya, Lepaskan!' }}
          </AmosButton>
        </div>
      </template>
    </AmosModal>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import api from '../../api/axios'
import { useAuthStore } from '../../stores/auth'
import { useToastStore } from '../../stores/toast'
import AmosButton from '../../components/ui/AmosButton.vue'
import AmosInput from '../../components/ui/AmosInput.vue'
import AmosModal from '../../components/ui/AmosModal.vue'
import BaseSelect from '../../components/common/BaseSelect.vue'
import {
  PhWifiHigh,
  PhIdentificationCard,
  PhCpu,
  PhClock,
  PhWaveform,
  PhCheckCircle,
  PhInfo,
  PhCheck,
  PhLink,
  PhPlus,
  PhMagnifyingGlass,
  PhUsers,
  PhWarning,
  PhTrash,
  PhCaretLeft,
  PhCaretRight,
  PhListBullets
} from '@phosphor-icons/vue'

const authStore = useAuthStore()
const toast = useToastStore()

// State Navigasi
const activeTab = ref('registrasi')

// State Pegawai & Pencarian
const employees = ref([])
const isLoadingEmployees = ref(false)
const searchQuery = ref('')
const nfcFilter = ref('all')
const isSubmitting = ref(false)

const filteredEmployees = computed(() => {
  let result = employees.value

  // Filter Dropdown
  if (nfcFilter.value === 'registered') result = result.filter(e => e.nfc_uid)
  if (nfcFilter.value === 'unregistered') result = result.filter(e => !e.nfc_uid)

  // Filter Search
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(emp => 
      emp.name.toLowerCase().includes(query) || 
      emp.nrp.toLowerCase().includes(query)
    )
  }

  return result
})

// Pagination
const currentPage = ref(1)
const itemsPerPage = ref(10)

const totalPages = computed(() => Math.ceil(filteredEmployees.value.length / itemsPerPage.value))

const paginatedEmployees = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filteredEmployees.value.slice(start, end)
})

const visiblePages = computed(() => {
  const total = totalPages.value
  const current = currentPage.value
  
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }
  
  if (current <= 3) return [1, 2, 3, 4, '...', total]
  if (current >= total - 2) return [1, '...', total - 3, total - 2, total - 1, total]
  
  return [1, '...', current - 1, current, current + 1, '...', total]
})

const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) currentPage.value = page
}

watch([searchQuery, nfcFilter], () => {
  currentPage.value = 1
})

// Computed: Statistik ringkasan (menghitung jumlah pegawai yang punya/belum punya NFC)
const nfcRegisteredCount = computed(() => employees.value.filter(e => e.nfc_uid).length)
const nfcUnregisteredCount = computed(() => employees.value.filter(e => !e.nfc_uid).length)

// Helper: Mengambil inisial nama untuk avatar (2 huruf pertama dari kata pertama & kedua)
const getInitials = (name) => {
  if (!name) return '?'
  const parts = name.split(' ').filter(Boolean)
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase()
  return parts[0].substring(0, 2).toUpperCase()
}

// State Registrasi Kartu
const scannedCards = ref([])
const showAssignModal = ref(false)
const activeAssignEmployee = ref(null)
const isConnected = ref(false)
const connectionError = ref(false)
let eventSource = null

const connectionStatusColor = computed(() => {
  if (connectionError.value) return 'text-rose-600 border-rose-200 bg-rose-50'
  if (isConnected.value) return 'text-teal-700 border-teal-200 bg-teal-50'
  return 'text-amber-600 border-amber-200 bg-amber-50'
})

const connectionStatusDotColor = computed(() => {
  if (connectionError.value) return 'bg-rose-500'
  if (isConnected.value) return 'bg-teal-500 animate-pulse'
  return 'bg-amber-500 animate-pulse'
})

// State Perangkat IoT
const devices = ref([])
const isLoadingDevices = ref(false)
const showAddDeviceModal = ref(false)
const isSubmittingDevice = ref(false)
const isEditMode = ref(false)
const editingId = ref(null)

const newDevice = ref({
  name: '',
  job_site_id: null,
  is_active: true
})

const openAddModal = () => {
  isEditMode.value = false
  editingId.value = null
  newDevice.value = { name: '', job_site_id: null, is_active: true }
  showAddDeviceModal.value = true
}

const openEditModal = (dev) => {
  isEditMode.value = true
  editingId.value = dev.id
  newDevice.value = { name: dev.name, job_site_id: dev.job_site_id, is_active: dev.is_active }
  showAddDeviceModal.value = true
}
// Lifecycle
let cleanupInterval = null

onMounted(() => {
  fetchEmployees()
  fetchJobSites()
  fetchDevices()
  connectSSE()

  // Membersihkan kartu tak dikenal dari antrean jika lebih dari 3 menit (180000 ms)
  cleanupInterval = setInterval(() => {
    if (scannedCards.value.length > 0) {
      const now = new Date()
      scannedCards.value = scannedCards.value.filter(card => (now - card.timestamp) < 180000)
    }
  }, 30000) // Cek setiap 30 detik
})

onUnmounted(() => {
  if (eventSource) {
    eventSource.close()
  }
  if (cleanupInterval) {
    clearInterval(cleanupInterval)
  }
})

// Methods: Employees
const fetchEmployees = async () => {
  isLoadingEmployees.value = true
  try {
    const response = await api.get('/employees?limit=1000') // Pastikan limit cukup untuk pencarian lokal
    employees.value = response.data.data?.data || []
  } catch (error) {
    console.error('Failed to fetch employees:', error)
    toast.error('Gagal memuat daftar pegawai')
  } finally {
    isLoadingEmployees.value = false
  }
}

// Methods: SSE Connection
const connectSSE = () => {
  const token = authStore.token
  if (!token) {
    connectionError.value = true
    return
  }

  const baseURL = api.defaults.baseURL || 'http://localhost:8080/api/v1'
  const sseUrl = `${baseURL}/iot/listen?token=${token}`

  eventSource = new EventSource(sseUrl)

  eventSource.onopen = () => {
    isConnected.value = true
    connectionError.value = false
  }

  // Mendengarkan event 'nfc_detected' (kartu kosong)
  eventSource.addEventListener('nfc_detected', (e) => {
    try {
      const data = JSON.parse(e.data)
      const uid = data.nfc_uid
      const timestamp = new Date()

      // Hindari duplikasi beruntun (3 detik)
      const lastCard = scannedCards.value[0]
      if (lastCard && lastCard.nfc_uid === uid && (timestamp - lastCard.timestamp < 3000)) {
        return 
      }
      
      if (showAssignModal.value && activeAssignEmployee.value) {
        // Ada modal yang menunggu tap, langsung tautkan!
        executeAssignNFC(activeAssignEmployee.value.id, uid)
      } else {
        // Tidak ada modal yang nunggu, masukin ke queue
        if (!scannedCards.value.find(c => c.nfc_uid === uid)) {
          scannedCards.value.unshift({
            id: Date.now(),
            nfc_uid: uid,
            timestamp: timestamp
          })
          toast.success('Kartu NFC tak terdaftar terdeteksi di antrean!')
        }
      }
    } catch (err) {
      console.error('Error parsing SSE data:', err)
    }
  })

  // Mendengarkan event 'attendance_verified'
  eventSource.addEventListener('attendance_verified', (e) => {
    try {
      const payload = JSON.parse(e.data)
      toast.info(`Absen masuk: ${payload.employee_name}`)
    } catch (err) {
      console.error('Error parsing attendance data:', err)
    }
  })

  eventSource.onerror = (err) => {
    isConnected.value = false
    connectionError.value = true
    console.error('SSE Error:', err)
  }
}

const formatTime = (date) => {
  return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}

// Methods: Smart Assign & Unlink
const showUnlinkConfirmModal = ref(false)
const unlinkingEmployee = ref(null)

const confirmUnlink = (emp) => {
  unlinkingEmployee.value = emp
  showUnlinkConfirmModal.value = true
}

const executeUnlinkNFC = async () => {
  if (!unlinkingEmployee.value) return
  isSubmitting.value = true
  try {
    await api.post('/iot/unlink-employee', {
      employee_id: unlinkingEmployee.value.id
    })
    
    // Update local data
    const empIdx = employees.value.findIndex(e => e.id === unlinkingEmployee.value.id)
    if (empIdx !== -1) {
      employees.value[empIdx].nfc_uid = null
    }
    
    toast.success(`NFC untuk ${unlinkingEmployee.value.name} berhasil dilepaskan.`)
    showUnlinkConfirmModal.value = false
    unlinkingEmployee.value = null
  } catch (error) {
    console.error('Unlink failed:', error)
    toast.error(error.response?.data?.message || 'Gagal melepaskan NFC')
  } finally {
    isSubmitting.value = false
  }
}

const openAssignModal = (emp) => {
  activeAssignEmployee.value = emp
  showAssignModal.value = true
}

const closeAssignModal = () => {
  showAssignModal.value = false
  setTimeout(() => { activeAssignEmployee.value = null }, 300)
}

const executeAssignNFC = async (empId, uid) => {
  isSubmitting.value = true
  try {
    await api.post('/iot/assign-employee', {
      employee_id: empId,
      nfc_uid: uid
    })
    
    // Update local data
    const empIdx = employees.value.findIndex(e => e.id === empId)
    if (empIdx !== -1) {
      employees.value[empIdx].nfc_uid = uid
    }
    
    // Remove from queue if it was there
    scannedCards.value = scannedCards.value.filter(c => c.nfc_uid !== uid)
    
    toast.success(`Berhasil! Kartu ${uid} telah ditautkan.`)
    closeAssignModal()
  } catch (error) {
    console.error('Assign failed:', error)
    toast.error(error.response?.data?.message || 'Gagal menautkan kartu')
  } finally {
    isSubmitting.value = false
  }
}

// Methods: Devices & Job Sites
const jobSites = ref([])

const fetchJobSites = async () => {
  try {
    const response = await api.get('/masters/job-sites')
    jobSites.value = response.data.data || []
  } catch (error) {
    console.error('Failed to fetch job sites:', error)
  }
}

const jobSiteOptions = computed(() => {
  const options = jobSites.value.map(site => ({
    value: site.id,
    label: site.name
  }))
  options.unshift({ value: null, label: '-- Tidak Terikat Area --' })
  return options
})

const getJobSiteName = (id) => {
  if (!id) return '-'
  const site = jobSites.value.find(s => s.id === id)
  return site ? site.name : `Site #${id}`
}

const visibleApiKeys = ref(new Set())
const toggleApiKey = (id) => {
  const newSet = new Set(visibleApiKeys.value)
  if (newSet.has(id)) {
    newSet.delete(id)
  } else {
    newSet.add(id)
  }
  visibleApiKeys.value = newSet
}

const fetchDevices = async () => {
  isLoadingDevices.value = true
  try {
    const response = await api.get('/iot/devices')
    devices.value = response.data.data || []
  } catch (error) {
    console.error('Failed to fetch devices:', error)
  } finally {
    isLoadingDevices.value = false
  }
}

const showApiKeyModal = ref(false)
const newApiKey = ref('')

const submitDevice = async () => {
  isSubmittingDevice.value = true
  try {
    const payload = {
      name: newDevice.value.name,
      job_site_id: newDevice.value.job_site_id ? Number(newDevice.value.job_site_id) : null,
      is_active: newDevice.value.is_active
    }
    
    if (isEditMode.value) {
      await api.put(`/iot/devices/${editingId.value}`, payload)
      toast.success('Perangkat berhasil diperbarui')
      showAddDeviceModal.value = false
      fetchDevices()
    } else {
      const response = await api.post('/iot/devices', payload)
      showAddDeviceModal.value = false
      fetchDevices()

      // Tampilkan API Key di Modal Custom
      newApiKey.value = response.data.data.api_key
      showApiKeyModal.value = true
    }
  } catch (error) {
    const errorMsg = error.response?.data?.message || 'Gagal menyimpan perangkat'
    toast.error(`Gagal: ${errorMsg}`)
  } finally {
    isSubmittingDevice.value = false
  }
}

const showDeleteConfirmModal = ref(false)
const deletingDeviceId = ref(null)

const deleteDevice = (id) => {
  deletingDeviceId.value = id
  showDeleteConfirmModal.value = true
}

const executeDeleteDevice = async () => {
  showDeleteConfirmModal.value = false
  try {
    await api.delete(`/iot/devices/${deletingDeviceId.value}`)
    toast.success('Perangkat berhasil dihapus')
    fetchDevices()
  } catch (error) {
    console.error('Failed to delete device:', error)
    toast.error('Gagal menghapus perangkat')
  }
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in-up {
  animation: fadeInUp 0.3s ease-out forwards;
}

/* Animasi radar berputar untuk modal NFC Assign */
@keyframes radarRing {
  0% { transform: scale(0.5); opacity: 0.6; }
  100% { transform: scale(1.2); opacity: 0; }
}
.animate-radar-ring-1 {
  animation: radarRing 2s cubic-bezier(0, 0.2, 0.8, 1) infinite;
}
.animate-radar-ring-2 {
  animation: radarRing 2s cubic-bezier(0, 0.2, 0.8, 1) infinite 0.5s;
}
.animate-radar-ring-3 {
  animation: radarRing 2s cubic-bezier(0, 0.2, 0.8, 1) infinite 1s;
}

/* Transisi untuk banner fade */
.fade-enter-active, .fade-leave-active {
  transition: all 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
