<template>
  <div class="space-y-6">
    <!-- Stat Cards Section -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <!-- Card: Total -->
      <div class="bg-gradient-to-br from-teal-900 via-slate-900 to-teal-950 text-white rounded-2xl p-5 relative overflow-hidden shadow-md border border-teal-800/50">
        <PhUsers :size="100" weight="duotone" class="absolute -right-4 -bottom-4 text-teal-500/20" />
        <div class="flex items-center gap-2 text-teal-400 mb-3">
          <PhUsers :size="18" weight="bold" />
          <span class="text-xs font-bold tracking-wider uppercase">Total</span>
        </div>
        <h2 class="text-3xl font-bold">{{ stats.total }}</h2>
      </div>

      <!-- Card: Akan Habis -->
      <div class="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm relative overflow-hidden">
        <div class="flex justify-between items-start mb-3">
          <div class="flex items-center gap-2 text-amber-500">
            <PhWarning :size="18" weight="bold" />
            <span class="text-xs font-bold tracking-wider uppercase">Kontrak Akan Habis</span>
          </div>
          <PhWarning :size="60" weight="duotone" class="absolute right-0 top-2 opacity-5 text-amber-500" />
        </div>
        <h2 class="text-3xl font-bold text-amber-600">{{ stats.akanHabis }}</h2>
        <p class="text-xs text-slate-500 mt-1">Sisa waktu &lt; 60 hari</p>
      </div>

      <!-- Card: Habis -->
      <div class="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm relative overflow-hidden">
        <div class="flex justify-between items-start mb-3">
          <div class="flex items-center gap-2 text-rose-500">
            <PhWarningCircle :size="18" weight="bold" />
            <span class="text-xs font-bold tracking-wider uppercase">Kontrak Habis</span>
          </div>
          <PhWarningCircle :size="60" weight="duotone" class="absolute right-0 top-2 opacity-5 text-rose-500" />
        </div>
        <h2 class="text-3xl font-bold text-rose-600">{{ stats.habis }}</h2>
        <p class="text-xs text-slate-500 mt-1">Masa berlaku selesai</p>
      </div>

      <!-- Card: Belum Lengkap -->
      <div class="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm relative overflow-hidden">
        <div class="flex justify-between items-start mb-3">
          <div class="flex items-center gap-2 text-purple-500">
            <PhFileDashed :size="18" weight="bold" />
            <span class="text-xs font-bold tracking-wider uppercase">Biodata Belum Lengkap</span>
          </div>
          <PhFileDashed :size="60" weight="duotone" class="absolute right-0 top-2 opacity-5 text-purple-500" />
        </div>
        <h2 class="text-3xl font-bold text-purple-600">{{ stats.belumLengkap }}</h2>
        <p class="text-xs text-slate-500 mt-1">Kelengkapan data &lt; 80%</p>
      </div>
    </div>

    <!-- Table / Form Container Section -->
    <div v-if="viewMode === 'list'" class="bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col animate-fade-in relative z-10">
      <!-- Toolbar (Fresh Design) -->
      <div class="p-5 border-b border-slate-100 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 bg-white">
        
        <!-- Search (Far Left) -->
        <div class="relative w-full sm:w-80 group shrink-0">
          <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <PhMagnifyingGlass class="text-slate-400 group-focus-within:text-teal-500 transition-colors" :size="18" />
          </div>
          <input 
            type="text" 
            v-model="searchQuery"
            placeholder="Ketik untuk mencari pegawai atau NRP..." 
            class="w-full pl-10 pr-4 py-2.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all placeholder:text-slate-400"
            @input="handleSearch"
          >
        </div>

        <!-- Actions -->
        <div class="flex flex-wrap items-center gap-2.5 w-full xl:w-auto xl:justify-end">
          
          <!-- Filter Button & Dropdown -->
          <div class="relative flex-1 sm:flex-none">
            <button @click.stop="toggleFilter" class="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 hover:border-teal-300 hover:text-teal-700 text-slate-700 text-sm font-medium rounded-xl transition-all shadow-sm hover:shadow-md" :class="{'ring-2 ring-teal-500/20 border-teal-500': showFilter}">
              <PhFunnel :size="16" weight="bold" :class="{'text-teal-600': showFilter}" />
              Filter
            </button>
            
            <!-- Filter Dropdown (Fresh) -->
            <div v-if="showFilter" @click.stop class="absolute right-0 top-full mt-3 w-80 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-5 z-40 origin-top-right animate-fade-in">
              <div class="space-y-5">
                <div>
                  <label class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5 block flex items-center gap-1.5"><PhWarningCircle weight="bold"/> Status Kontrak</label>
                  <div class="grid grid-cols-2 gap-2">
                    <button class="px-3 py-2 text-xs font-semibold rounded-xl border border-teal-100 bg-teal-50 text-teal-700 hover:bg-teal-100 transition-colors text-left flex justify-between">Aman <span>{{ stats.aman }}</span></button>
                    <button class="px-3 py-2 text-xs font-semibold rounded-xl border border-amber-100 bg-amber-50 text-amber-700 hover:bg-amber-100 transition-colors text-left flex justify-between">Akan Habis <span>{{ stats.akanHabis }}</span></button>
                    <button class="px-3 py-2 text-xs font-semibold rounded-xl border border-rose-100 bg-rose-50 text-rose-700 hover:bg-rose-100 transition-colors text-left flex justify-between col-span-2">Sudah Habis <span>{{ stats.habis }}</span></button>
                  </div>
                </div>
                <div>
                  <label class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5 block flex items-center gap-1.5"><PhFileDashed weight="bold"/> Kelengkapan</label>
                  <div class="flex flex-col gap-2">
                    <button class="px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-colors text-left flex justify-between items-center">
                      <div class="flex items-center gap-2"><div class="w-2 h-2 rounded-full bg-emerald-500"></div> Lengkap (≥80%)</div>
                      <span class="text-slate-400">{{ stats.lengkap }}</span>
                    </button>
                    <button class="px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-colors text-left flex justify-between items-center">
                      <div class="flex items-center gap-2"><div class="w-2 h-2 rounded-full bg-rose-500"></div> Belum Lengkap</div>
                      <span class="text-slate-400">{{ stats.belumLengkap }}</span>
                    </button>
                  </div>
                </div>
                <div>
                  <label class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5 block flex items-center gap-1.5"><PhMapPin weight="bold"/> Pilih Site</label>
                  <BaseSelect 
                    v-model="selectedJobSite"
                    :options="jobSiteOptions"
                    placeholder="Semua Lokasi"
                  />
                </div>
              </div>
              <div class="flex items-center gap-3 mt-6 pt-5 border-t border-slate-100">
                <button @click="resetFilter" class="flex-1 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-sm font-semibold rounded-xl transition-colors">Reset</button>
                <button @click="applyFilter" class="flex-1 px-4 py-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white text-sm font-bold rounded-xl transition-all shadow-sm">Terapkan</button>
              </div>
            </div>
          </div>

          <!-- Sort Button & Dropdown -->
          <div class="relative flex-1 sm:flex-none">
            <button @click.stop="toggleSort" class="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 hover:border-teal-300 hover:text-teal-700 text-slate-700 text-sm font-medium rounded-xl transition-all shadow-sm hover:shadow-md" :class="{'ring-2 ring-teal-500/20 border-teal-500': showSort}">
              <PhSortAscending :size="16" weight="bold" :class="{'text-teal-600': showSort}" />
              Urutkan
            </button>

            <!-- Sort Dropdown (Fresh) -->
            <div v-if="showSort" @click.stop class="absolute right-0 top-full mt-3 w-56 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-2 z-40 origin-top-right animate-fade-in flex flex-col gap-1">
              <button @click="applySort('Nama (A-Z)')" class="w-full text-left px-4 py-2.5 text-sm rounded-xl hover:bg-teal-50 text-teal-700 font-semibold flex items-center justify-between bg-teal-50/50">
                Nama (A-Z)
                <PhCheck :size="16" weight="bold" />
              </button>
              <button @click="applySort('Nama (Z-A)')" class="w-full text-left px-4 py-2.5 text-sm rounded-xl hover:bg-slate-50 text-slate-600 font-medium transition-colors">Nama (Z-A)</button>
              <button @click="applySort('NRP')" class="w-full text-left px-4 py-2.5 text-sm rounded-xl hover:bg-slate-50 text-slate-600 font-medium transition-colors">NRP</button>
              <div class="h-px bg-slate-100 my-1"></div>
              <button @click="applySort('Kontrak Terdekat')" class="w-full text-left px-4 py-2.5 text-sm rounded-xl hover:bg-slate-50 text-slate-600 font-medium transition-colors">Kontrak Terdekat</button>
              <button @click="applySort('Kontrak Terjauh')" class="w-full text-left px-4 py-2.5 text-sm rounded-xl hover:bg-slate-50 text-slate-600 font-medium transition-colors">Kontrak Terjauh</button>
              <div class="h-px bg-slate-100 my-1"></div>
              <button @click="applySort('Biodata Tertinggi')" class="w-full text-left px-4 py-2.5 text-sm rounded-xl hover:bg-slate-50 text-slate-600 font-medium transition-colors">Biodata Tertinggi</button>
              <button @click="applySort('Biodata Terendah')" class="w-full text-left px-4 py-2.5 text-sm rounded-xl hover:bg-slate-50 text-slate-600 font-medium transition-colors">Biodata Terendah</button>
            </div>
          </div>

          <div class="h-8 w-px bg-slate-200 hidden sm:block mx-2"></div>

          <!-- Action Buttons -->
          <button @click="viewMode = 'create'" class="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white text-sm font-bold rounded-xl transition-all shadow-md shadow-teal-500/20 hover:shadow-lg hover:shadow-teal-500/30 hover:-translate-y-0.5">
            <PhPlus :size="18" weight="bold" />
            Tambah Data
          </button>
          
          <div class="relative">
            <button @click.stop="showExcelMenu = !showExcelMenu" class="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 hover:border-teal-400 hover:bg-teal-50 hover:text-teal-700 text-slate-700 text-sm font-semibold rounded-xl transition-all shadow-sm hover:shadow-md">
              <PhFileXls :size="18" weight="fill" class="text-emerald-600" />
              <PhCaretDown :size="14" weight="bold" class="text-slate-400 transition-transform" :class="showExcelMenu ? 'rotate-180' : ''" />
            </button>
            
            <!-- Excel Action Menu -->
            <transition name="dropdown">
              <div v-if="showExcelMenu" class="absolute right-0 top-full mt-2 w-48 bg-white border border-slate-100 rounded-2xl shadow-xl shadow-slate-200/50 overflow-hidden z-50">
                <button @click="exportExcel" class="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-600 hover:text-teal-700 hover:bg-teal-50 transition-colors border-b border-slate-50">
                  <PhDownloadSimple :size="18" class="text-teal-600" />
                  Export Data
                </button>
                <button @click="showImportModal = true; showExcelMenu = false" class="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 transition-colors">
                  <PhUploadSimple :size="18" class="text-emerald-600" />
                  Import Excel
                </button>
              </div>
            </transition>
          </div>
        </div>
      </div>

      <!-- Table Container -->
      <div class="overflow-x-auto min-h-[400px]">
        <table class="w-full text-left text-sm whitespace-nowrap">
          <thead class="bg-slate-50/80 text-slate-500 font-semibold text-xs uppercase tracking-wider border-b border-slate-100">
            <tr>
              <th class="px-5 py-4 w-10 text-center">
                <input type="checkbox" :checked="isAllSelected" @change="toggleSelectAll" class="w-4 h-4 text-teal-600 bg-white border-slate-300 rounded focus:ring-teal-500 cursor-pointer">
              </th>
              <th class="px-5 py-4">Pegawai</th>
              <th class="px-5 py-4">Posisi & Lokasi</th>
              <th class="px-5 py-4">Kontak</th>
              <th class="px-5 py-4">Kontrak</th>
              <th class="px-5 py-4 text-center">Biodata</th>
              <th class="px-5 py-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-if="loading" class="animate-pulse">
              <td colspan="7" class="px-6 py-12 text-center text-slate-400">
                <div class="flex flex-col items-center justify-center gap-3">
                  <div class="w-8 h-8 border-4 border-blue-100 border-t-blue-500 rounded-full animate-spin"></div>
                  <span class="font-medium">Memuat data pegawai...</span>
                </div>
              </td>
            </tr>
            <tr v-else-if="employees.length === 0">
              <td colspan="7" class="px-6 py-16 text-center text-slate-500">
                <div class="flex flex-col items-center justify-center gap-3">
                  <div class="p-5 bg-slate-50 rounded-full">
                    <PhUsers :size="40" class="text-slate-300" weight="duotone" />
                  </div>
                  <h3 class="text-base font-semibold text-slate-700">Tidak ada data pegawai</h3>
                  <p class="text-sm">Gunakan fitur Tambah atau Import Excel untuk memasukkan data.</p>
                </div>
              </td>
            </tr>
            <tr v-else v-for="(emp, index) in employees" :key="emp.id" class="hover:bg-teal-50/30 transition-colors group">
              <td class="px-5 py-4 text-center">
                <input type="checkbox" v-model="selectedIds" :value="emp.id" class="w-4 h-4 text-teal-600 bg-white border-slate-300 rounded focus:ring-teal-500 cursor-pointer opacity-50 group-hover:opacity-100 transition-opacity">
              </td>
              
              <!-- Pegawai Info -->
              <td class="px-5 py-4">
                <div class="flex items-center gap-3.5">
                  <div class="relative">
                    <div class="w-10 h-10 rounded-full bg-gradient-to-tr from-teal-500 to-emerald-500 text-white flex items-center justify-center font-bold shadow-sm">
                      {{ emp.name.charAt(0).toUpperCase() }}
                    </div>
                    <span 
                      class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white"
                      :class="emp.status === 'AKTIF' ? 'bg-teal-500' : 'bg-rose-500'"
                    ></span>
                  </div>
                  <div class="flex flex-col">
                    <span class="font-bold text-slate-800">{{ emp.name }}</span>
                    <div class="flex items-center gap-2 mt-0.5">
                      <span class="text-xs font-medium text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">{{ emp.nrp }}</span>
                      <span class="text-xs text-slate-400">{{ emp.gender === 'M' ? 'Laki-laki' : 'Perempuan' }}</span>
                    </div>
                  </div>
                </div>
              </td>

              <!-- Posisi & Lokasi -->
              <td class="px-5 py-4">
                <div class="flex flex-col">
                  <span class="font-semibold text-slate-700">{{ emp.position || '-' }}</span>
                  <div class="flex items-center gap-1.5 mt-1 text-xs font-medium text-teal-600 bg-teal-50 w-max px-2 py-0.5 rounded-md border border-teal-100/50">
                    <PhMapPin :size="12" weight="fill" />
                    {{ emp.jobSite || '-' }}
                  </div>
                </div>
              </td>

              <!-- Kontak -->
              <td class="px-5 py-4 text-slate-600">
                <div class="flex flex-col gap-1">
                  <div class="flex items-center gap-1.5">
                    <PhPhone :size="14" class="text-slate-400" />
                    <span class="text-sm">{{ emp.phone || '-' }}</span>
                  </div>
                  <div class="flex items-center gap-1.5">
                    <PhEnvelopeSimple :size="14" class="text-slate-400" />
                    <span class="text-xs text-slate-500 truncate max-w-[150px]">{{ emp.email || '-' }}</span>
                  </div>
                </div>
              </td>

              <!-- Kontrak -->
              <td class="px-5 py-4">
                <div class="flex flex-col items-start gap-1.5">
                  <span class="text-sm font-semibold text-slate-700">{{ emp.contractType || '-' }}</span>
                  <div v-if="emp.contractEndDate" class="flex items-center gap-1.5 text-xs">
                    <span 
                      class="px-2 py-0.5 rounded-md font-medium"
                      :class="getContractStatusClass(emp.contractEndDate)"
                    >
                      {{ getContractStatusText(emp.contractEndDate) }}
                    </span>
                    <span class="text-slate-500">s.d. {{ formatDate(emp.contractEndDate) }}</span>
                  </div>
                  <span v-else class="text-xs text-slate-400 italic">Belum ada kontrak</span>
                </div>
              </td>

              <!-- Biodata Progress -->
              <td class="px-5 py-4">
                <div class="flex flex-col items-center justify-center gap-1.5">
                  <div class="relative flex items-center justify-center w-12 h-12">
                    <svg class="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                      <!-- Background Circle -->
                      <circle cx="18" cy="18" r="16" fill="none" class="stroke-slate-100" stroke-width="3"></circle>
                      <!-- Progress Circle -->
                      <circle 
                        cx="18" cy="18" r="16" fill="none" 
                        :class="getCompletionColor(emp.biodataCompletion).stroke" 
                        stroke-width="3" 
                        stroke-dasharray="100" 
                        :stroke-dashoffset="100 - emp.biodataCompletion"
                        stroke-linecap="round"
                      ></circle>
                    </svg>
                    <div class="absolute inset-0 flex items-center justify-center">
                      <span class="text-xs font-bold" :class="getCompletionColor(emp.biodataCompletion).text">
                        {{ emp.biodataCompletion }}%
                      </span>
                    </div>
                  </div>
                </div>
              </td>

              <!-- Aksi -->
              <td class="px-5 py-4 text-right">
                <div class="flex items-center justify-end gap-1.5 opacity-100 transition-opacity">
                  <button @click="viewDetail(emp)" class="p-2 text-teal-600 hover:bg-teal-50 rounded-xl transition-colors tooltip-target" title="Lihat Detail">
                    <PhEye :size="20" weight="duotone" />
                  </button>
                  <button @click="confirmDelete(emp)" class="p-2 text-rose-600 hover:bg-rose-50 rounded-xl transition-colors tooltip-target" title="Hapus">
                    <PhTrash :size="20" weight="duotone" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div class="p-5 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-white mt-auto" v-if="totalPages > 0">
        <div class="flex items-center gap-4">
          <div class="text-sm text-slate-500">
            Menampilkan <span class="font-semibold text-slate-700">{{ ((currentPage - 1) * limit) + 1 }}</span> hingga 
            <span class="font-semibold text-slate-700">{{ Math.min(currentPage * limit, totalData) }}</span> 
            dari <span class="font-semibold text-slate-700">{{ totalData }}</span>
          </div>
          
          <div class="w-full sm:w-40 shrink-0">
            <BaseSelect 
              v-model="limit"
              :options="limitOptions"
              @change="handleSearch"
              placeholder="Jumlah data"
              placement="top"
            />
          </div>
        </div>
        
        <div class="flex gap-1.5 bg-slate-50 p-1 rounded-xl border border-slate-100">
          <button 
            @click="changePage(currentPage - 1)" 
            :disabled="currentPage === 1"
            class="px-2 py-1.5 rounded-lg hover:bg-white hover:shadow-sm text-slate-600 disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:shadow-none transition-all"
          >
            <PhCaretLeft :size="16" weight="bold" />
          </button>
          
          <button 
            v-for="page in displayedPages" 
            :key="page"
            @click="page !== '...' ? changePage(page) : null"
            :class="[
              'min-w-[32px] h-8 flex items-center justify-center rounded-lg text-sm font-semibold transition-all',
              page === currentPage 
                ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-sm border border-transparent' 
                : page === '...'
                  ? 'text-slate-400 cursor-default'
                  : 'text-slate-600 hover:bg-white hover:text-teal-600 hover:shadow-sm'
            ]"
          >
            {{ page }}
          </button>

          <button 
            @click="changePage(currentPage + 1)" 
            :disabled="currentPage === totalPages"
            class="px-2 py-1.5 rounded-lg hover:bg-white hover:shadow-sm text-slate-600 disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:shadow-none transition-all"
          >
            <PhCaretRight :size="16" weight="bold" />
          </button>
        </div>
      </div>
    </div>

    <!-- Create Form Component -->
    <PegawaiForm 
      v-else-if="viewMode === 'create'" 
      @close="viewMode = 'list'" 
      @submit="handleSavePegawai" 
    />

    <!-- Detail Pegawai Component -->
    <PegawaiDetail 
      v-else-if="viewMode === 'detail'" 
      :employee="selectedEmployee"
      @close="viewMode = 'list'" 
    />

    <!-- Import Excel Modal -->
    <PegawaiImportModal 
      :isOpen="showImportModal"
      @close="showImportModal = false"
      @uploaded="handleImportSuccess"
    />

    <!-- Delete Confirmation Modal -->
    <div v-if="showDeleteModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" @click="showDeleteModal = false"></div>
      <div class="relative bg-white rounded-3xl shadow-2xl p-6 md:p-8 w-full max-w-sm text-center animate-fade-in-up">
        <div class="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <PhWarningCircle :size="32" weight="fill" />
        </div>
        <h3 class="text-xl font-bold text-slate-800 mb-2">Hapus Data Pegawai?</h3>
        <p class="text-sm text-slate-500 mb-6 leading-relaxed">
          Tindakan ini tidak dapat dibatalkan. Apakah Anda yakin ingin menghapus data pegawai <strong class="text-slate-700">{{ employeeToDelete?.name }}</strong>?
        </p>
        <div class="flex gap-3">
          <button @click="showDeleteModal = false" class="flex-1 py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors text-sm">Batal</button>
          <button @click="executeDelete" class="flex-1 py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl transition-colors text-sm shadow-sm hover:shadow-md">Ya, Hapus</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import PegawaiForm from '../../components/pegawai/PegawaiForm.vue'
import PegawaiDetail from '../../components/pegawai/PegawaiDetail.vue'
import PegawaiImportModal from '../../components/pegawai/PegawaiImportModal.vue'
import BaseSelect from '../../components/common/BaseSelect.vue'
import { 
  PhMagnifyingGlass, 
  PhFileXls,
  PhFolderNotchOpen, 
  PhPlus, 
  PhUsers,
  PhMapPin,
  PhPhone,
  PhEnvelopeSimple,
  PhEye,
  PhTrash,
  PhCaretLeft,
  PhCaretRight,
  PhFunnel,
  PhSortAscending,
  PhCheck,
  PhWarning,
  PhWarningCircle,
  PhFileDashed,
  PhCaretDown,
  PhDownloadSimple,
  PhUploadSimple
} from '@phosphor-icons/vue'

const router = useRouter()

// State
const employees = ref([])
const loading = ref(true)
const searchQuery = ref('')
const currentPage = ref(1)
const totalPages = ref(1)
const totalData = ref(0)
const limit = ref(10)
const limitOptions = [
  { value: 10, label: '10 / halaman' },
  { value: 25, label: '25 / halaman' },
  { value: 50, label: '50 / halaman' }
]

const selectedIds = ref([])
const isAllSelected = computed(() => {
  return employees.value.length > 0 && selectedIds.value.length === employees.value.length
})

const toggleSelectAll = () => {
  if (isAllSelected.value) {
    selectedIds.value = []
  } else {
    selectedIds.value = employees.value.map(e => e.id)
  }
}

// View State
const viewMode = ref('list') // 'list' | 'create'

// Filter State
const selectedJobSite = ref('')
const jobSiteOptions = [
  { value: '', label: 'Semua Lokasi' },
  { value: 'BRE', label: 'BRE' },
  { value: 'AGMR BLOK 2', label: 'AGMR BLOK 2' }
]

// Stats Data (Realtime calculation placeholder)
const stats = ref({
  total: 0,
  aman: 0,
  akanHabis: 0,
  habis: 0,
  lengkap: 0,
  belumLengkap: 0
})

let searchTimeout = null

// Dropdown States
const showFilter = ref(false)
const showSort = ref(false)
const showExcelMenu = ref(false)
const showImportModal = ref(false)
const showDeleteModal = ref(false)
const selectedEmployee = ref(null)
const employeeToDelete = ref(null)

const viewDetail = (emp) => {
  selectedEmployee.value = emp
  viewMode.value = 'detail'
}

const confirmDelete = (emp) => {
  employeeToDelete.value = emp
  showDeleteModal.value = true
}

const executeDelete = () => {
  // Simulasi hapus data
  const idx = employees.value.findIndex(e => e.id === employeeToDelete.value.id)
  if (idx !== -1) employees.value.splice(idx, 1)
  
  showDeleteModal.value = false
  employeeToDelete.value = null
  alert('Data pegawai berhasil dihapus!')
}

const toggleFilter = () => {
  showFilter.value = !showFilter.value
  if (showFilter.value) {
    showSort.value = false
    showExcelMenu.value = false
  }
}

const applyFilter = () => {
  showFilter.value = false
  currentPage.value = 1
  fetchEmployees()
}

const resetFilter = () => {
  showFilter.value = false
  currentPage.value = 1
  fetchEmployees()
}

const applySort = (sortOption) => {
  showSort.value = false
  console.log('Sorting by:', sortOption)
  fetchEmployees()
}

const toggleSort = () => {
  showSort.value = !showSort.value
  if (showSort.value) {
    showFilter.value = false
    showExcelMenu.value = false
  }
}

// Global click outside handler
const closeDropdowns = () => {
  showFilter.value = false
  showSort.value = false
  showExcelMenu.value = false
}

// Click outside to close dropdowns (simple implementation via global listener could be added)

// Fetch Data (Mockup Premium)
const fetchEmployees = async () => {
  loading.value = true
  
  try {
    // Simulasi delay jaringan
    await new Promise(resolve => setTimeout(resolve, 600))
    
    // Mock Data modern
    const mockData = [
      { id: 1, nrp: 'AM122076', name: 'ABDUL HADI', gender: 'M', status: 'AKTIF', position: 'DRIVER', jobSite: 'BRE', phone: '081234567890', email: 'abdul.hadi@amos.com', contractType: 'Kontrak VIII', contractEndDate: '2024-06-09', biodataCompletion: 13 },
      { id: 2, nrp: 'AM122090', name: 'ABDUL KHAIR', gender: 'M', status: 'AKTIF', position: 'DRIVER', jobSite: 'AGMR BLOK 2', phone: '-', email: '-', contractType: 'Kontrak VIII', contractEndDate: '2024-07-04', biodataCompletion: 9 },
      { id: 3, nrp: 'AM125044', name: 'ABDUL MAJID', gender: 'M', status: 'AKTIF', position: 'DRIVER', jobSite: 'BRE', phone: '08111222333', email: 'abdul.majid@amos.com', contractType: 'Kontrak I', contractEndDate: '2024-04-01', biodataCompletion: 13 },
      { id: 4, nrp: 'AM124021', name: 'ABDUL RAHIM', gender: 'M', status: 'RESIGN', position: 'DRIVER', jobSite: 'BRE', phone: '085544332211', email: 'abdul.rahim@amos.com', contractType: 'Kontrak VII', contractEndDate: '2026-02-26', biodataCompletion: 13 },
      { id: 5, nrp: 'AM325014', name: 'ABDUL RAHMAN', gender: 'M', status: 'AKTIF', position: 'OPERATOR', jobSite: 'BRE', phone: '089988776655', email: 'rahman.a@amos.com', contractType: null, contractEndDate: null, biodataCompletion: 22 },
      { id: 6, nrp: 'AM210088', name: 'SITI NURHALIZA', gender: 'F', status: 'AKTIF', position: 'HR ADMIN', jobSite: 'HO JAKARTA', phone: '081299887766', email: 'siti.nur@amos.com', contractType: 'PKWTT (Tetap)', contractEndDate: '2099-12-31', biodataCompletion: 85 },
      { id: 7, nrp: 'AM190045', name: 'BAMBANG PAMUNGKAS', gender: 'M', status: 'AKTIF', position: 'SUPERVISOR', jobSite: 'AGMR BLOK 2', phone: '081122334455', email: 'bambang.p@amos.com', contractType: 'Kontrak III', contractEndDate: '2024-11-15', biodataCompletion: 100 },
    ]
    
    let filtered = mockData
    if (searchQuery.value) {
      const s = searchQuery.value.toLowerCase()
      filtered = mockData.filter(e => e.name.toLowerCase().includes(s) || e.nrp.toLowerCase().includes(s) || (e.position && e.position.toLowerCase().includes(s)))
    }
    
    employees.value = filtered
    totalData.value = mockData.length
    totalPages.value = Math.ceil(totalData.value / limit.value)
    
    // Calculate stats
    stats.value.total = mockData.length
    stats.value.habis = mockData.filter(e => getContractStatusText(e.contractEndDate) === 'Habis').length
    stats.value.akanHabis = mockData.filter(e => getContractStatusText(e.contractEndDate) === 'Akan Habis').length
    stats.value.aman = mockData.filter(e => getContractStatusText(e.contractEndDate) === 'Aktif').length
    stats.value.lengkap = mockData.filter(e => e.biodataCompletion >= 80).length
    stats.value.belumLengkap = mockData.filter(e => e.biodataCompletion < 80).length
    
  } catch (error) {
    console.error('Failed to fetch employees:', error)
  } finally {
    loading.value = false
  }
}

// Formatters & Helpers
const formatDate = (dateString) => {
  if (!dateString) return '-'
  const d = new Date(dateString)
  if (d.getFullYear() > 2050) return 'Permanen' // Fallback for PKWTT
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des']
  return `${d.getDate().toString().padStart(2, '0')} ${months[d.getMonth()]} ${d.getFullYear()}`
}

const getContractStatusText = (dateString) => {
  if (!dateString) return '-'
  const d = new Date(dateString)
  if (d.getFullYear() > 2050) return 'Aktif'
  
  const today = new Date()
  const diffTime = d - today
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays < 0) return 'Habis'
  if (diffDays <= 30) return 'Akan Habis'
  return 'Aktif'
}

const getContractStatusClass = (dateString) => {
  const status = getContractStatusText(dateString)
  if (status === 'Habis') return 'bg-rose-100 text-rose-700'
  if (status === 'Akan Habis') return 'bg-amber-100 text-amber-700'
  if (status === 'Aktif') return 'bg-emerald-100 text-emerald-700'
  return 'bg-slate-100 text-slate-600'
}

const getCompletionColor = (percent) => {
  if (percent >= 80) return { stroke: 'stroke-emerald-500', text: 'text-emerald-600' }
  if (percent >= 40) return { stroke: 'stroke-amber-500', text: 'text-amber-600' }
  return { stroke: 'stroke-rose-500', text: 'text-rose-600' }
}

// Logic
const handleSearch = () => {
  clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => {
    currentPage.value = 1
    fetchEmployees()
  }, 400)
}

const changePage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
    fetchEmployees()
  }
}

const exportExcel = () => {
  const blob = new Blob(['Mock Excel Data'], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
  const url = window.URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `Data_Pegawai_${new Date().getTime()}.xlsx`
  a.click()
  showExcelMenu.value = false
}

const handleImportSuccess = (file) => {
  console.log('File imported:', file.name)
  alert(`Berhasil mengimpor data dari ${file.name}`)
  showImportModal.value = false
  fetchEmployees()
}

const displayedPages = computed(() => {
  const pages = []
  if (totalPages.value <= 5) {
    for (let i = 1; i <= totalPages.value; i++) pages.push(i)
  } else {
    if (currentPage.value <= 3) {
      pages.push(1, 2, 3, 4, '...', totalPages.value)
    } else if (currentPage.value >= totalPages.value - 2) {
      pages.push(1, '...', totalPages.value - 3, totalPages.value - 2, totalPages.value - 1, totalPages.value)
    } else {
      pages.push(1, '...', currentPage.value - 1, currentPage.value, currentPage.value + 1, '...', totalPages.value)
    }
  }
  return pages
})

const handleSavePegawai = (formData) => {
  console.log('New Pegawai Data:', formData)
  // TODO: Integrasi dengan API Create Employee
  // Simulasi sukses:
  alert('Berhasil menambah pegawai!')
  viewMode.value = 'list'
  fetchEmployees()
}

onMounted(() => {
  fetchEmployees()
  document.addEventListener('click', closeDropdowns)
})

onUnmounted(() => {
  document.removeEventListener('click', closeDropdowns)
})

</script>

<style scoped>
/* Dropdown Animation */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px) scaleY(0.95);
}
</style>
