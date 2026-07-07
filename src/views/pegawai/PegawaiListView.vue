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
                    <button @click="currentFilterStatus = 'Aman'" :class="currentFilterStatus === 'Aman' ? 'ring-2 ring-teal-500 bg-teal-100' : 'bg-teal-50'" class="px-3 py-2 text-xs font-semibold rounded-xl border border-teal-100 text-teal-700 hover:bg-teal-100 transition-colors text-left flex justify-between">Aman <span>{{ stats.aman }}</span></button>
                    <button @click="currentFilterStatus = 'Akan Habis'" :class="currentFilterStatus === 'Akan Habis' ? 'ring-2 ring-amber-500 bg-amber-100' : 'bg-amber-50'" class="px-3 py-2 text-xs font-semibold rounded-xl border border-amber-100 text-amber-700 hover:bg-amber-100 transition-colors text-left flex justify-between">Akan Habis <span>{{ stats.akanHabis }}</span></button>
                    <button @click="currentFilterStatus = 'Habis'" :class="currentFilterStatus === 'Habis' ? 'ring-2 ring-rose-500 bg-rose-100' : 'bg-rose-50'" class="px-3 py-2 text-xs font-semibold rounded-xl border border-rose-100 text-rose-700 hover:bg-rose-100 transition-colors text-left flex justify-between col-span-2">Sudah Habis <span>{{ stats.habis }}</span></button>
                  </div>
                </div>
                <div>
                  <label class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5 block flex items-center gap-1.5"><PhFileDashed weight="bold"/> Kelengkapan</label>
                  <div class="flex flex-col gap-2">
                    <button @click="currentFilterCompletion = 'Lengkap'" :class="currentFilterCompletion === 'Lengkap' ? 'ring-2 ring-teal-500 bg-slate-50' : 'bg-white'" class="px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors text-left flex justify-between items-center">
                      <div class="flex items-center gap-2"><div class="w-2 h-2 rounded-full bg-emerald-500"></div> Lengkap (≥80%)</div>
                      <span class="text-slate-400">{{ stats.lengkap }}</span>
                    </button>
                    <button @click="currentFilterCompletion = 'Belum Lengkap'" :class="currentFilterCompletion === 'Belum Lengkap' ? 'ring-2 ring-rose-500 bg-slate-50' : 'bg-white'" class="px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors text-left flex justify-between items-center">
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
              <button @click="applySort('Nama (A-Z)')" :class="currentSort === 'Nama (A-Z)' ? 'bg-teal-50/50 text-teal-700' : 'text-slate-600 hover:bg-slate-50'" class="w-full text-left px-4 py-2.5 text-sm rounded-xl font-semibold flex items-center justify-between transition-colors">
                Nama (A-Z) <PhCheck v-if="currentSort === 'Nama (A-Z)'" :size="16" weight="bold" />
              </button>
              <button @click="applySort('Nama (Z-A)')" :class="currentSort === 'Nama (Z-A)' ? 'bg-teal-50/50 text-teal-700' : 'text-slate-600 hover:bg-slate-50'" class="w-full text-left px-4 py-2.5 text-sm rounded-xl font-semibold flex items-center justify-between transition-colors">
                Nama (Z-A) <PhCheck v-if="currentSort === 'Nama (Z-A)'" :size="16" weight="bold" />
              </button>
              <button @click="applySort('NRP')" :class="currentSort === 'NRP' ? 'bg-teal-50/50 text-teal-700' : 'text-slate-600 hover:bg-slate-50'" class="w-full text-left px-4 py-2.5 text-sm rounded-xl font-semibold flex items-center justify-between transition-colors">
                NRP <PhCheck v-if="currentSort === 'NRP'" :size="16" weight="bold" />
              </button>
              <div class="h-px bg-slate-100 my-1"></div>
              <button @click="applySort('Kontrak Terdekat')" :class="currentSort === 'Kontrak Terdekat' ? 'bg-teal-50/50 text-teal-700' : 'text-slate-600 hover:bg-slate-50'" class="w-full text-left px-4 py-2.5 text-sm rounded-xl font-semibold flex items-center justify-between transition-colors">
                Kontrak Terdekat <PhCheck v-if="currentSort === 'Kontrak Terdekat'" :size="16" weight="bold" />
              </button>
              <button @click="applySort('Kontrak Terjauh')" :class="currentSort === 'Kontrak Terjauh' ? 'bg-teal-50/50 text-teal-700' : 'text-slate-600 hover:bg-slate-50'" class="w-full text-left px-4 py-2.5 text-sm rounded-xl font-semibold flex items-center justify-between transition-colors">
                Kontrak Terjauh <PhCheck v-if="currentSort === 'Kontrak Terjauh'" :size="16" weight="bold" />
              </button>
              <div class="h-px bg-slate-100 my-1"></div>
              <button @click="applySort('Biodata Tertinggi')" :class="currentSort === 'Biodata Tertinggi' ? 'bg-teal-50/50 text-teal-700' : 'text-slate-600 hover:bg-slate-50'" class="w-full text-left px-4 py-2.5 text-sm rounded-xl font-semibold flex items-center justify-between transition-colors">
                Biodata Tertinggi <PhCheck v-if="currentSort === 'Biodata Tertinggi'" :size="16" weight="bold" />
              </button>
              <button @click="applySort('Biodata Terendah')" :class="currentSort === 'Biodata Terendah' ? 'bg-teal-50/50 text-teal-700' : 'text-slate-600 hover:bg-slate-50'" class="w-full text-left px-4 py-2.5 text-sm rounded-xl font-semibold flex items-center justify-between transition-colors">
                Biodata Terendah <PhCheck v-if="currentSort === 'Biodata Terendah'" :size="16" weight="bold" />
              </button>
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
              <th class="px-5 py-4 w-12 text-center">
                <input type="checkbox" :checked="isAllSelected" @change="toggleSelectAll" class="w-4 h-4 text-teal-600 bg-white border-slate-300 rounded focus:ring-teal-500 cursor-pointer">
              </th>
              <th class="px-5 py-4 transition-all duration-300">
                <div v-if="selectedIds.length > 0" class="flex items-center gap-3 animate-fade-in-up">
                  <span class="text-rose-600 font-bold text-xs">{{ selectedIds.length }} Terpilih</span>
                  <button @click="confirmBulkDelete" class="flex items-center gap-1.5 px-3 py-1.5 bg-rose-100 text-rose-700 hover:bg-rose-600 hover:text-white rounded-lg transition-all shadow-sm font-semibold text-xs border border-rose-200 hover:border-rose-600">
                    <PhTrash :size="14" weight="bold" />
                    Hapus Semua
                  </button>
                </div>
                <span v-else class="animate-fade-in">Pegawai</span>
              </th>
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
            <tr v-else-if="paginatedEmployees.length === 0">
              <td colspan="7" class="px-6 py-16 text-center text-slate-500">
                <div class="flex flex-col items-center justify-center gap-3">
                  <div class="p-5 bg-slate-50 rounded-full">
                    <PhUsers :size="40" class="text-slate-300" weight="duotone" />
                  </div>
                  <h3 class="text-base font-semibold text-slate-700">Tidak ada data pegawai</h3>
                  <p class="text-sm">Silakan ubah filter atau gunakan fitur Tambah.</p>
                </div>
              </td>
            </tr>
            <tr v-else v-for="(emp, index) in paginatedEmployees" :key="emp.id" class="hover:bg-teal-50/30 transition-colors group">
              <td class="px-5 py-4 text-center">
                <input type="checkbox" v-model="selectedIds" :value="emp.id" class="w-4 h-4 text-teal-600 bg-white border-slate-300 rounded focus:ring-teal-500 cursor-pointer opacity-50 group-hover:opacity-100 transition-opacity">
              </td>
              
              <!-- Pegawai Info -->
              <td class="px-5 py-4">
                <div class="flex items-center gap-3.5">
                  <div class="relative">
                    <div v-if="!emp.profilePhotoUrl" class="w-10 h-10 rounded-full bg-gradient-to-tr from-teal-500 to-emerald-500 text-white flex items-center justify-center font-bold shadow-sm">
                      {{ emp.name.charAt(0).toUpperCase() }}
                    </div>
                    <img v-else :src="emp.profilePhotoUrl" class="w-10 h-10 rounded-full object-cover shadow-sm border border-slate-200" :alt="emp.name" />
                  </div>
                  <div class="flex flex-col">
                    <span class="font-bold text-slate-800">{{ emp.name }}</span>
                    <div class="flex items-center gap-2 mt-0.5">
                      <span class="text-xs font-medium text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">{{ emp.nrp }}</span>
                      <span class="text-xs text-slate-400">{{ (emp.gender === 'M' || emp.gender === 'L') ? 'Laki-laki' : 'Perempuan' }}</span>
                    </div>
                  </div>
                </div>
              </td>

              <!-- Posisi & Lokasi -->
              <td class="px-5 py-4">
                <div class="flex flex-col">
                  <span class="font-semibold text-slate-700">{{ emp.position?.name || emp.position || '-' }}</span>
                  <div class="flex items-center gap-1.5 mt-1 text-xs font-medium text-teal-600 bg-teal-50 w-max px-2 py-0.5 rounded-md border border-teal-100/50">
                    <PhMapPin :size="12" weight="fill" />
                    {{ emp.job_site?.name || emp.jobSite || '-' }}
                  </div>
                </div>
              </td>

              <!-- Kontak -->
              <td class="px-5 py-4 text-slate-600">
                <div class="flex flex-col gap-1">
                  <div class="flex items-center gap-1.5">
                    <PhPhone :size="14" class="text-slate-400" />
                    <span class="text-sm">{{ emp.detail?.phone_number || emp.phone || '-' }}</span>
                  </div>
                  <div class="flex items-center gap-1.5">
                    <PhEnvelopeSimple :size="14" class="text-slate-400" />
                    <span class="text-xs text-slate-500 truncate max-w-[150px]">{{ emp.user?.email || emp.detail?.personal_email || emp.email || '-' }}</span>
                  </div>
                </div>
              </td>

              <!-- Kontrak -->
              <td class="px-5 py-4">
                <div class="flex flex-col items-start gap-1.5">
                  <span class="text-sm font-semibold text-slate-700">
                    {{ emp.contract_history && emp.contract_history.length > 0 ? emp.contract_history[0].contract_type?.name : (emp.contractType || '-') }}
                  </span>
                  <div v-if="emp.contract_history && emp.contract_history.length > 0 && emp.contract_history[0].end_date" class="flex items-center gap-1.5 text-xs">
                    <span 
                      class="px-2 py-0.5 rounded-md font-medium"
                      :class="getContractStatusClass(emp.contract_history[0].end_date)"
                    >
                      {{ getContractStatusText(emp.contract_history[0].end_date) }}
                    </span>
                    <span class="text-slate-500">s.d. {{ formatDate(emp.contract_history[0].end_date) }}</span>
                  </div>
                  <span v-else-if="emp.contract_history && emp.contract_history.length > 0" class="text-xs text-slate-400 italic">PKWTT (Permanen)</span>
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
                        :class="getCompletionColor(emp.biodataCompletion || 0).stroke" 
                        stroke-width="3" 
                        stroke-dasharray="100" 
                        :stroke-dashoffset="100 - (emp.biodataCompletion || 0)"
                        stroke-linecap="round"
                      ></circle>
                    </svg>
                    <div class="absolute inset-0 flex items-center justify-center">
                      <span class="text-xs font-bold" :class="getCompletionColor(emp.biodataCompletion || 0).text">
                        {{ emp.biodataCompletion || 0 }}%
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
      @save="handleUpdatePegawai"
    />

    <!-- Import Excel Modal -->
    <PegawaiImportModal 
      :isOpen="showImportModal"
      @close="showImportModal = false"
      @uploaded="handleImportSuccess"
    />

    <!-- Delete Confirmation Modal -->
    <AmosModal 
      v-model="showDeleteModal" 
      title="Konfirmasi Hapus" 
      maxWidth="sm"
    >
      <div class="text-center">
        <div class="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <PhWarningCircle :size="32" weight="fill" />
        </div>
        <h3 class="text-xl font-bold text-slate-800 mb-2">Hapus Data Pegawai?</h3>
        <p class="text-sm text-slate-500 mb-6 leading-relaxed">
          Tindakan ini permanen. Apakah Anda yakin ingin menghapus <strong class="text-slate-700" v-if="!isBulkDelete">{{ employeeToDelete?.name }}</strong><strong class="text-slate-700" v-else>{{ selectedIds.length }} data terpilih</strong>?<br><br>
          <span class="text-rose-500 text-xs font-semibold bg-rose-50 p-2 rounded-lg block border border-rose-100">
            ⚠️ Perhatian: Seluruh riwayat kontrak dan <b>akun sistem (User Login)</b> milik data ini juga akan ikut dihapus.
          </span>
        </p>
      </div>
      <template #footer>
        <AmosButton variant="outline" class="flex-1" @click="showDeleteModal = false">Batal</AmosButton>
        <AmosButton variant="danger" class="flex-1" @click="isBulkDelete ? executeBulkDelete() : executeDelete()">Ya, Hapus</AmosButton>
      </template>
    </AmosModal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import PegawaiForm from '../../components/pegawai/PegawaiForm.vue'
import PegawaiDetail from '../../components/pegawai/PegawaiDetail.vue'
import PegawaiImportModal from '../../components/pegawai/PegawaiImportModal.vue'
import BaseSelect from '../../components/common/BaseSelect.vue'
import AmosModal from '../../components/ui/AmosModal.vue'
import AmosButton from '../../components/ui/AmosButton.vue'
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

import { usePegawaiStore } from '../../stores/pegawai'
import { useToastStore } from '../../stores/toast'
import api from '../../api/axios'

const router = useRouter()
const pegawaiStore = usePegawaiStore()
const toast = useToastStore()

// State
const allEmployees = computed(() => pegawaiStore.employees)
const loading = computed(() => pegawaiStore.loading)
const searchQuery = ref('')
const currentPage = ref(1)
const limit = ref(10)
const limitOptions = [
  { value: 10, label: '10 / halaman' },
  { value: 25, label: '25 / halaman' },
  { value: 50, label: '50 / halaman' },
  { value: 100, label: '100 / halaman' }
]

const currentSort = ref('Nama (A-Z)')
const currentFilterStatus = ref('')
const currentFilterCompletion = ref('')

const selectedIds = ref([])
const isAllSelected = computed(() => {
  return paginatedEmployees.value.length > 0 && selectedIds.value.length === paginatedEmployees.value.length
})

const toggleSelectAll = () => {
  if (isAllSelected.value) {
    selectedIds.value = []
  } else {
    selectedIds.value = paginatedEmployees.value.map(e => e.id)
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

// Stats Data
const stats = computed(() => {
  let aman = 0, akanHabis = 0, habis = 0, lengkap = 0, belumLengkap = 0
  allEmployees.value.forEach(emp => {
    let status = '-'
    if (emp.contract_history && emp.contract_history.length > 0 && emp.contract_history[0].end_date) {
      status = getContractStatusText(emp.contract_history[0].end_date)
    } else if (emp.contract_history && emp.contract_history.length > 0) {
      status = 'Aktif'
    }
    if (status === 'Aman' || status === 'Aktif') aman++
    else if (status === 'Akan Habis') akanHabis++
    else if (status === 'Habis') habis++
    
    if (emp.biodataCompletion >= 80) lengkap++
    else belumLengkap++
  })
  
  return {
    total: allEmployees.value.length,
    aman, akanHabis, habis, lengkap, belumLengkap
  }
})

let searchTimeout = null

// Dropdown States
const showFilter = ref(false)
const showSort = ref(false)
const showExcelMenu = ref(false)
const showImportModal = ref(false)
const showDeleteModal = ref(false)
const isBulkDelete = ref(false)
const selectedEmployee = ref(null)
const employeeToDelete = ref(null)

const viewDetail = async (emp) => {
  try {
    const fullDetail = await pegawaiStore.fetchEmployeeDetail(emp.id)
    selectedEmployee.value = fullDetail
    viewMode.value = 'detail'
  } catch (error) {
    toast.error('Gagal memuat detail pegawai: ' + error.message)
  }
}

const confirmDelete = (emp) => {
  isBulkDelete.value = false
  employeeToDelete.value = emp
  showDeleteModal.value = true
}

const confirmBulkDelete = () => {
  if (selectedIds.value.length === 0) return
  isBulkDelete.value = true
  showDeleteModal.value = true
}

const executeDelete = async () => {
  if (!employeeToDelete.value) return
  
  try {
    await pegawaiStore.deleteEmployee(employeeToDelete.value.id)
    toast.success('Data pegawai berhasil dihapus!')
    fetchEmployees()
    selectedIds.value = selectedIds.value.filter(id => id !== employeeToDelete.value.id)
  } catch (err) {
    toast.error('Gagal menghapus data: ' + err.message)
  } finally {
    showDeleteModal.value = false
    employeeToDelete.value = null
  }
}

const executeBulkDelete = async () => {
  try {
    const promises = selectedIds.value.map(id => pegawaiStore.deleteEmployee(id))
    await Promise.all(promises)
    toast.success(`${selectedIds.value.length} data pegawai berhasil dihapus!`)
    selectedIds.value = []
    fetchEmployees()
  } catch (err) {
    toast.error('Gagal menghapus beberapa data: ' + err.message)
  } finally {
    showDeleteModal.value = false
    isBulkDelete.value = false
  }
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
}

const resetFilter = () => {
  showFilter.value = false
  selectedJobSite.value = ''
  currentFilterStatus.value = ''
  currentFilterCompletion.value = ''
  currentPage.value = 1
}

const applySort = (sortOption) => {
  currentSort.value = sortOption
  showSort.value = false
  currentPage.value = 1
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

// Local Computed Filtering & Sorting
const filteredAndSortedEmployees = computed(() => {
  let result = [...allEmployees.value]
  
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(emp => emp.name.toLowerCase().includes(q) || emp.nrp.toLowerCase().includes(q))
  }
  
  if (selectedJobSite.value) {
    result = result.filter(emp => {
      const site = emp.job_site?.name || emp.jobSite || ''
      return site.toLowerCase() === selectedJobSite.value.toLowerCase()
    })
  }
  
  if (currentFilterStatus.value) {
    result = result.filter(emp => {
      let status = 'Aman' // Default if permanent
      if (emp.contract_history && emp.contract_history.length > 0 && emp.contract_history[0].end_date) {
        status = getContractStatusText(emp.contract_history[0].end_date)
        if (status === 'Aktif') status = 'Aman'
      } else if (!emp.contract_history || emp.contract_history.length === 0) {
        status = '-'
      }
      return status === currentFilterStatus.value
    })
  }
  
  if (currentFilterCompletion.value) {
    result = result.filter(emp => {
      if (currentFilterCompletion.value === 'Lengkap') return (emp.biodataCompletion || 0) >= 80
      return (emp.biodataCompletion || 0) < 80
    })
  }
  
  result.sort((a, b) => {
    switch (currentSort.value) {
      case 'Nama (Z-A)': return b.name.localeCompare(a.name)
      case 'NRP': return a.nrp.localeCompare(b.nrp)
      case 'Biodata Tertinggi': return (b.biodataCompletion || 0) - (a.biodataCompletion || 0)
      case 'Biodata Terendah': return (a.biodataCompletion || 0) - (b.biodataCompletion || 0)
      case 'Kontrak Terdekat': {
        const getEnd = x => (x.contract_history && x.contract_history[0]?.end_date) ? new Date(x.contract_history[0].end_date).getTime() : Infinity
        return getEnd(a) - getEnd(b)
      }
      case 'Kontrak Terjauh': {
        const getEnd = x => (x.contract_history && x.contract_history[0]?.end_date) ? new Date(x.contract_history[0].end_date).getTime() : -Infinity
        return getEnd(b) - getEnd(a)
      }
      case 'Nama (A-Z)':
      default:
        return a.name.localeCompare(b.name)
    }
  })
  
  return result
})

const totalData = computed(() => filteredAndSortedEmployees.value.length)
const totalPages = computed(() => Math.ceil(totalData.value / limit.value) || 1)

const paginatedEmployees = computed(() => {
  const start = (currentPage.value - 1) * limit.value
  return filteredAndSortedEmployees.value.slice(start, start + limit.value)
})

// Fetch Data
const fetchEmployees = async () => {
  // Fetch ALL data once so local filtering works across all pages
  await pegawaiStore.fetchEmployees({
    page: 1,
    limit: 10000, 
    search: '' // get all for local search
  })
}

// Formatters & Helpers
const formatDate = (dateString) => {
  if (!dateString) return '-'
  const d = new Date(dateString)
  if (d.getFullYear() > 2050 || d.getFullYear() <= 1900) return 'Permanen' // Fallback for PKWTT / 0001-01-01 / Excel Epoch 1900
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des']
  return `${d.getDate().toString().padStart(2, '0')} ${months[d.getMonth()]} ${d.getFullYear()}`
}

const getContractStatusText = (dateString) => {
  if (!dateString) return '-'
  const d = new Date(dateString)
  if (d.getFullYear() > 2050 || d.getFullYear() <= 1900) return 'Aktif' // PKWTT / null date / Excel Epoch 1900
  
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
  currentPage.value = 1
}

const changePage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}

const exportExcel = async () => {
  try {
    await pegawaiStore.downloadExcel()
    showExcelMenu.value = false
    toast.success('File Excel berhasil diunduh')
  } catch (error) {
    toast.error('Gagal mengunduh file Excel')
  }
}

const handleImportSuccess = (file) => {
  toast.success(`Berhasil mengimpor data dari ${file.name}`)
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

const handleSavePegawai = async (formData) => {
  try {
    // Step 1: Buat akun User (agar pegawai bisa login di mobile)
    const userRes = await api.post('/auth/register-employee', {
      nama_lengkap: formData.name.toUpperCase(),
      nrp: formData.nrp.toUpperCase(),
      email: formData.email,
      password: formData.password
    })
    const userId = userRes.data.data?.id || userRes.data.user_id

    // Step 2: Buat data Employee dengan field names yang sesuai backend
    const empRes = await pegawaiStore.createEmployee({
      user_id: userId,
      nrp: formData.nrp.toUpperCase(),
      name: formData.name.toUpperCase(),
      gender: formData.gender,
      position_id: Number(formData.positionId) || 0,
      department_id: Number(formData.departmentId) || 0,
      job_site_id: Number(formData.jobSiteId) || 0,
      status: 'AKTIF',
      join_date: formData.contractStart || ''
    })

    // Step 3: Buat kontrak jika data kontrak diisi
    const employeeId = empRes?.data?.id
    if (employeeId && formData.contractTypeId && formData.contractStart) {
      try {
        await api.post(`/employees/${employeeId}/contracts`, {
          contract_type_id: Number(formData.contractTypeId),
          decree_number: formData.contractNo || '',
          start_date: formData.contractStart,
          end_date: formData.contractEnd || '2099-12-31'
        })
      } catch (contractErr) {
        console.error('Kontrak gagal dibuat, tapi pegawai sudah tersimpan:', contractErr)
      }
    }

    toast.success('Berhasil menambah pegawai!')
    viewMode.value = 'list'
    fetchEmployees()
  } catch (err) {
    toast.error('Gagal menyimpan: ' + (err.response?.data?.error || err.response?.data?.message || pegawaiStore.error || err.message))
  }
}

const handleUpdatePegawai = async (formData) => {
  if (!selectedEmployee.value) return
  try {
    await pegawaiStore.updateEmployee(selectedEmployee.value.id, formData)
    toast.success('Data pegawai berhasil diperbarui!')
    // Update local selectedEmployee and refetch list
    const updatedDetail = await pegawaiStore.fetchEmployeeDetail(selectedEmployee.value.id)
    selectedEmployee.value = updatedDetail
    fetchEmployees()
  } catch (err) {
    toast.error('Gagal memperbarui: ' + (pegawaiStore.error || err.message))
  }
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
