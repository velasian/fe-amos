<template>
  <div class="space-y-6 animate-fade-in font-sans">
    
    <!-- Premium Segmented Control Tabs -->
    <div class="flex items-center justify-center sm:justify-start">
      <div class="bg-slate-100/80 p-1.5 rounded-xl inline-flex gap-1 shadow-inner border border-slate-200/50">
        <button 
          @click="activeTab = 'list'"
          class="px-6 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 flex items-center gap-2.5"
          :class="activeTab === 'list' ? 'bg-white text-emerald-700 shadow-sm border border-slate-200/50 scale-100' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50 scale-95'"
        >
          <ClipboardDocumentListIcon class="w-4.5 h-4.5" :class="activeTab === 'list' ? 'text-emerald-500' : ''" />
          Daftar MCU
        </button>
        <button 
          @click="activeTab = 'create'"
          class="px-6 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 flex items-center gap-2.5"
          :class="activeTab === 'create' ? 'bg-white text-emerald-700 shadow-sm border border-slate-200/50 scale-100' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50 scale-95'"
        >
          <CalendarDaysIcon class="w-4.5 h-4.5" :class="activeTab === 'create' ? 'text-emerald-500' : ''" />
          Buat Jadwal Baru
        </button>
      </div>
    </div>

    <!-- Tab 1: Daftar MCU -->
    <div v-if="activeTab === 'list'" class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
      
      <!-- Toolbar -->
      <div class="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/30">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100/50">
            <HeartIcon class="w-5 h-5" />
          </div>
          <div>
            <h2 class="text-base font-bold text-slate-800">Jadwal Pemeriksaan MCU</h2>
            <p class="text-[11px] text-slate-500 font-medium">Total {{ mcuList.length }} pegawai terjadwal</p>
          </div>
        </div>

        <div class="flex items-center gap-3 w-full sm:w-auto">
          <!-- Search -->
          <div class="relative w-full sm:w-64">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon class="w-4 h-4 text-slate-400" />
            </div>
            <input 
              v-model="searchListQuery" 
              type="text" 
              placeholder="Cari pegawai..." 
              class="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all placeholder:text-slate-300"
            />
          </div>
          <!-- Export -->
          <button @click="exportData" :disabled="loadingMcus || mcuList.length === 0" class="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50 text-slate-600 text-sm font-semibold rounded-xl transition-all shadow-sm shrink-0 disabled:opacity-50 disabled:cursor-not-allowed">
            <ArrowDownTrayIcon class="w-4 h-4" />
            <span class="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      <!-- Table Area -->
      <div class="overflow-x-auto min-h-[400px]">
        
        <!-- Loading State -->
        <div v-if="loadingMcus" class="flex flex-col items-center justify-center h-64 text-slate-400">
          <svg class="animate-spin h-8 w-8 text-emerald-500 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
          <p class="text-sm font-medium">Memuat data jadwal...</p>
        </div>

        <!-- Empty State -->
        <div v-else-if="filteredMcuList.length === 0" class="flex flex-col items-center justify-center h-64 text-center">
          <div class="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 border border-slate-100">
            <ClipboardDocumentListIcon class="w-8 h-8 text-slate-300" />
          </div>
          <h3 class="text-base font-bold text-slate-700 mb-1">Belum Ada Jadwal</h3>
          <p class="text-sm text-slate-500">Gunakan tab Buat Jadwal Baru untuk mendaftarkan pegawai.</p>
        </div>

        <!-- Data Table -->
        <table v-else class="w-full text-left text-sm whitespace-nowrap">
          <thead class="bg-slate-50/80 text-slate-500 font-semibold text-[10px] uppercase tracking-wider border-b border-slate-100">
            <tr>
              <th class="px-5 py-4 w-12">No</th>
              <th class="px-5 py-4">Nama Pegawai</th>
              <th class="px-5 py-4">Identitas (NRP & NIK)</th>
              <th class="px-5 py-4 text-center">Usia</th>
              <th class="px-5 py-4">Posisi & Site</th>
              <th class="px-5 py-4 text-center">Tanggal MCU</th>
              <th class="px-5 py-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-for="(req, index) in filteredMcuList" :key="req.id" class="hover:bg-emerald-50/30 transition-colors group">
              <td class="px-5 py-4 text-[11px] text-slate-400 font-medium">{{ index + 1 }}</td>
              <td class="px-5 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                    {{ getInitials(req.nama) }}
                  </div>
                  <div class="flex flex-col">
                    <span class="font-bold text-slate-800">{{ req.nama }}</span>
                  </div>
                </div>
              </td>
              <td class="px-5 py-4">
                <div class="flex flex-col gap-1">
                  <span class="text-[11px] font-mono font-bold text-slate-700 bg-slate-100/80 border border-slate-200/50 px-2 py-0.5 rounded-md w-max">NRP: {{ req.nrp }}</span>
                  <span class="text-[10px] font-mono font-bold text-blue-600 bg-blue-50 border border-blue-100/50 px-2 py-0.5 rounded-md w-max">NIK: {{ getPegawaiNIK(req.pegawai_id) }}</span>
                </div>
              </td>
              <td class="px-5 py-4 text-center">
                <span class="text-[11px] font-bold text-slate-600">{{ req.usia }} th</span>
              </td>
              <td class="px-5 py-4">
                <div class="flex flex-col">
                  <span class="font-semibold text-slate-700 text-xs">{{ req.jabatan || '-' }}</span>
                  <span class="text-[10px] text-slate-500 mt-0.5">{{ req.job_site || '-' }}</span>
                </div>
              </td>
              <td class="px-5 py-4 text-center">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100/50 rounded-lg text-xs font-semibold shadow-sm">
                  <CalendarIcon class="w-3.5 h-3.5 opacity-70" />
                  {{ formatDate(req.tanggal_mcu) }}
                </span>
              </td>
              <td class="px-5 py-4 text-right">
                <button @click="deleteMcu(req.id)" class="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors tooltip" title="Batalkan Jadwal">
                  <TrashIcon class="w-5 h-5" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Tab 2: Buat Jadwal -->
    <div v-if="activeTab === 'create'" class="animate-in fade-in slide-in-from-bottom-2 duration-300">
      
      <!-- Stats Row -->
      <div class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <div class="flex items-center gap-2 mb-2">
            <UsersIcon class="w-4.5 h-4.5 text-blue-500" />
            <span class="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Total Pegawai</span>
          </div>
          <p class="text-3xl font-black text-slate-800">{{ pegawaiList.length }}</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm relative overflow-hidden">
          <div class="absolute right-0 top-0 w-24 h-24 bg-emerald-50 rounded-full blur-2xl -mr-10 -mt-10"></div>
          <div class="flex items-center gap-2 mb-2 relative">
            <CheckCircleIcon class="w-4.5 h-4.5 text-emerald-500" />
            <span class="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Kandidat Dipilih</span>
          </div>
          <p class="text-3xl font-black relative" :class="form.pegawai_ids.length > 0 ? 'text-emerald-600' : 'text-slate-300'">{{ form.pegawai_ids.length }}</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm col-span-2 md:col-span-1">
          <div class="flex items-center gap-2 mb-2">
            <CalendarIcon class="w-4.5 h-4.5 text-amber-500" />
            <span class="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Tanggal MCU</span>
          </div>
          <p class="text-sm font-bold mt-2" :class="form.tanggal_mcu ? 'text-slate-800' : 'text-slate-400'">
            {{ form.tanggal_mcu ? formatDate(form.tanggal_mcu) : 'Belum ditentukan' }}
          </p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        <!-- Left Column: Form (5 cols) -->
        <div class="lg:col-span-5 flex flex-col gap-6">
          <div class="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm flex-1">
            <div class="px-5 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
              <div class="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-black border border-emerald-200/50">1</div>
              <h2 class="font-bold text-slate-800 text-sm">Detail Pelaksanaan</h2>
            </div>
            <div class="p-5 space-y-5">
              <div>
                <label class="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Tanggal MCU <span class="text-rose-500">*</span></label>
                <div class="relative group">
                  <input 
                    type="date" 
                    v-model="form.tanggal_mcu" 
                    :min="minDate"
                    class="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm transition-all" 
                  />
                  <CalendarDaysIcon class="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors pointer-events-none" />
                </div>
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Catatan Tambahan <span class="text-slate-400 font-medium normal-case">(opsional)</span></label>
                <textarea 
                  v-model="form.notes" 
                  rows="4" 
                  placeholder="Contoh: Lokasi MCU di Klinik Sehat, wajib puasa 10 jam..."
                  class="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none resize-none text-sm transition-all placeholder:text-slate-300"
                ></textarea>
              </div>
            </div>
          </div>

          <div v-if="!canSubmit && (form.pegawai_ids.length === 0 || !form.tanggal_mcu)" class="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex items-start gap-3 shadow-sm">
            <ExclamationTriangleIcon class="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div class="text-xs text-amber-800 font-medium leading-relaxed">
              <p v-if="!form.tanggal_mcu" class="mb-1">• Mohon pilih tanggal pelaksanaan MCU.</p>
              <p v-if="form.pegawai_ids.length === 0">• Silakan pilih minimal 1 pegawai dari daftar di samping.</p>
            </div>
          </div>

          <button 
            @click="submitSchedule" 
            :disabled="!canSubmit || submitting"
            class="w-full py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl font-bold hover:from-emerald-700 hover:to-teal-700 disabled:from-slate-300 disabled:to-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed transition-all shadow-lg shadow-emerald-500/20 hover:shadow-xl hover:shadow-emerald-500/30 hover:-translate-y-0.5 disabled:hover:translate-y-0 disabled:shadow-none flex items-center justify-center gap-2"
          >
            <template v-if="submitting">
              <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              <span>Menyimpan Jadwal...</span>
            </template>
            <template v-else>
              <PaperAirplaneIcon class="w-5 h-5" />
              <span>Jadwalkan {{ form.pegawai_ids.length }} Pegawai</span>
            </template>
          </button>
        </div>

        <!-- Right Column: Pegawai List (7 cols) -->
        <div class="lg:col-span-7">
          <div class="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm flex flex-col h-[700px]">
            <div class="px-5 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between shrink-0">
              <div class="flex items-center gap-3">
                <div class="w-7 h-7 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-black border border-blue-200/50">2</div>
                <h2 class="font-bold text-slate-800 text-sm">Daftar Kandidat Pegawai</h2>
              </div>
              <span v-if="form.pegawai_ids.length > 0" class="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-bold border border-emerald-200/50 shadow-sm animate-fade-in">
                {{ form.pegawai_ids.length }} Terpilih
              </span>
            </div>

            <div class="p-4 border-b border-slate-100 shrink-0 bg-white">
              <div class="relative group">
                <MagnifyingGlassIcon class="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 group-focus-within:text-emerald-500 transition-colors" />
                <input 
                  type="text" 
                  v-model="searchQuery" 
                  placeholder="Cari berdasarkan nama atau NRP..."
                  class="w-full pl-10 pr-10 py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all" 
                />
                <button 
                  v-if="searchQuery" 
                  @click="searchQuery = ''" 
                  class="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-md transition-colors"
                >
                  <XMarkIcon class="w-4 h-4" />
                </button>
              </div>

              <div class="flex items-center justify-between mt-3 px-1">
                <label class="flex items-center gap-2.5 cursor-pointer group select-none">
                  <div class="relative flex items-center justify-center">
                    <input 
                      type="checkbox" 
                      @change="toggleAllPegawai" 
                      :checked="isAllSelected"
                      class="peer sr-only" 
                    />
                    <div class="w-5 h-5 rounded border-2 border-slate-300 bg-white peer-checked:bg-emerald-500 peer-checked:border-emerald-500 transition-all flex items-center justify-center">
                      <CheckIcon class="w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <span class="text-xs font-bold text-slate-500 group-hover:text-slate-800 transition-colors uppercase tracking-wider">
                    {{ isAllSelected ? 'Batalkan Semua' : 'Pilih Semua Hasil' }}
                  </span>
                </label>
                <span class="text-xs font-bold text-slate-400">{{ filteredPegawai.length }} data</span>
              </div>
            </div>

            <!-- Scrollable List Area -->
            <div class="flex-1 overflow-y-auto custom-scrollbar bg-slate-50/30">
              
              <!-- Loading -->
              <div v-if="loadingPegawai" class="h-full flex flex-col items-center justify-center p-8 text-slate-400">
                <svg class="animate-spin h-8 w-8 text-emerald-500 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                <p class="text-sm font-medium">Sinkronisasi data pegawai...</p>
              </div>

              <!-- Empty State -->
              <div v-else-if="filteredPegawai.length === 0" class="h-full flex flex-col items-center justify-center p-8 text-center">
                <div class="w-16 h-16 bg-white border border-slate-100 rounded-full flex items-center justify-center mb-4 shadow-sm">
                  <UserGroupIcon class="w-8 h-8 text-slate-300" />
                </div>
                <p class="text-sm font-bold text-slate-600">Tidak ada pegawai ditemukan</p>
                <p v-if="searchQuery" class="text-xs text-slate-400 mt-1">Coba gunakan kata kunci pencarian lain.</p>
              </div>

              <!-- List Items -->
              <div v-else class="divide-y divide-slate-100/80 p-2">
                <div 
                  v-for="peg in filteredPegawai" 
                  :key="peg.id" 
                  @click="togglePegawai(peg.id)"
                  class="flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all duration-200 group select-none"
                  :class="form.pegawai_ids.includes(peg.id) ? 'bg-emerald-50 shadow-sm border border-emerald-100/50' : 'hover:bg-white hover:shadow-sm border border-transparent'"
                >
                  <div class="relative flex items-center justify-center shrink-0">
                    <input 
                      type="checkbox" 
                      :checked="form.pegawai_ids.includes(peg.id)" 
                      class="peer sr-only" 
                    />
                    <div class="w-5 h-5 rounded border-2 border-slate-300 bg-white peer-checked:bg-emerald-500 peer-checked:border-emerald-500 transition-all flex items-center justify-center group-hover:border-emerald-400">
                      <CheckIcon class="w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  
                  <div class="w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shrink-0 transition-all shadow-sm"
                       :class="form.pegawai_ids.includes(peg.id) ? 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white' : 'bg-slate-100 text-slate-500 border border-slate-200'">
                    {{ getInitials(peg.name) }}
                  </div>
                  
                  <div class="flex-1 min-w-0">
                    <p class="font-bold text-sm truncate transition-colors" :class="form.pegawai_ids.includes(peg.id) ? 'text-emerald-900' : 'text-slate-800'">
                      {{ peg.name }}
                    </p>
                    <p class="text-xs truncate mt-1 flex items-center gap-1.5" :class="form.pegawai_ids.includes(peg.id) ? 'text-emerald-700' : 'text-slate-500'">
                      <span class="font-mono font-bold bg-slate-200/50 text-slate-700 px-1.5 py-0.5 rounded border border-slate-200">{{ peg.nrp }}</span>
                      <span class="opacity-40">•</span>
                      <span class="font-mono font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100/50" v-if="peg.detail?.nik">NIK: {{ peg.detail.nik }}</span>
                      <span class="font-mono font-bold text-rose-500 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-100/50" v-else>NIK: Belum Ada</span>
                    </p>
                  </div>
                  
                  <div class="hidden sm:flex flex-col items-end gap-1">
                    <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border bg-white"
                          :class="form.pegawai_ids.includes(peg.id) ? 'text-emerald-600 border-emerald-200' : 'text-slate-400 border-slate-200'">
                      {{ peg.job_site?.name || 'NO SITE' }}
                    </span>
                    <span class="text-[10px] font-bold text-slate-400">
                      {{ calculateAge(peg.detail?.birth_date) }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <AmosModal 
      v-model="showDeleteModal" 
      title="Batalkan Jadwal" 
      maxWidth="sm"
    >
      <div class="text-center">
        <div class="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <TrashIcon class="w-8 h-8" />
        </div>
        <h3 class="text-xl font-bold text-slate-800 mb-2">Batalkan Jadwal MCU?</h3>
        <p class="text-sm text-slate-500 mb-6 leading-relaxed">
          Apakah Anda yakin ingin membatalkan dan menghapus jadwal MCU ini? Tindakan ini tidak dapat dibatalkan.
        </p>
      </div>
      <template #footer>
        <AmosButton variant="outline" class="flex-1" @click="showDeleteModal = false">Kembali</AmosButton>
        <AmosButton variant="danger" class="flex-1" @click="executeDelete">Ya, Batalkan</AmosButton>
      </template>
    </AmosModal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '../../api/axios'
import { useToastStore } from '../../stores/toast'
import AmosModal from '../../components/ui/AmosModal.vue'
import AmosButton from '../../components/ui/AmosButton.vue'
import {
  CalendarDaysIcon,
  CalendarIcon,
  UsersIcon,
  CheckCircleIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
  UserGroupIcon,
  PaperAirplaneIcon,
  ExclamationTriangleIcon,
  HeartIcon,
  ClipboardDocumentListIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  TrashIcon,
  ClockIcon,
  CheckIcon
} from '@heroicons/vue/24/outline'

const toast = useToastStore()

const activeTab = ref('list')
const mcuList = ref([])
const pegawaiList = ref([])
const loadingMcus = ref(false)
const loadingPegawai = ref(false)
const submitting = ref(false)

// Modal State
const showDeleteModal = ref(false)
const mcuToDelete = ref(null)

// Searches
const searchQuery = ref('')
const searchListQuery = ref('')

const form = ref({
  tanggal_mcu: '',
  notes: '',
  pegawai_ids: []
})

const minDate = computed(() => {
  const today = new Date();
  return today.toISOString().split('T')[0];
});

// Load MCU List
const fetchMcus = async () => {
  loadingMcus.value = true
  try {
    const response = await api.get('/mcu')
    mcuList.value = response.data || []
  } catch (error) {
    console.error('Error fetching MCUs:', error)
    toast.error('Gagal memuat data MCU')
  } finally {
    loadingMcus.value = false
  }
}

// Load Pegawai List
const fetchPegawai = async () => {
  loadingPegawai.value = true
  try {
    const response = await api.get('/mcu/pegawai')
    pegawaiList.value = response.data || []
  } catch (error) {
    console.error('Error fetching pegawai:', error)
  } finally {
    loadingPegawai.value = false
  }
}

onMounted(() => {
  fetchMcus()
  fetchPegawai()
})

const getInitials = (name) => {
  if (!name) return '?';
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
};

const calculateAge = (birthDateStr) => {
  if (!birthDateStr) return '-'
  const birthDate = new Date(birthDateStr)
  if (isNaN(birthDate.getTime())) return '-'
  const diff = Date.now() - birthDate.getTime()
  const ageDate = new Date(diff)
  return `${Math.abs(ageDate.getUTCFullYear() - 1970)} th`
}

const getPegawaiNIK = (pegawaiId) => {
  const p = pegawaiList.value.find(x => x.id === pegawaiId);
  return p?.detail?.nik || '-';
}

const filteredMcuList = computed(() => {
  if (!searchListQuery.value) return mcuList.value
  const query = searchListQuery.value.toLowerCase()
  return mcuList.value.filter(m => 
    m.nrp?.toLowerCase().includes(query) || 
    m.nama?.toLowerCase().includes(query)
  )
})

const filteredPegawai = computed(() => {
  if (!searchQuery.value) return pegawaiList.value
  const query = searchQuery.value.toLowerCase()
  return pegawaiList.value.filter(p => 
    p.nrp?.toLowerCase().includes(query) || 
    p.name?.toLowerCase().includes(query)
  )
})

const isAllSelected = computed(() => {
  return filteredPegawai.value.length > 0 && 
         filteredPegawai.value.every(p => form.value.pegawai_ids.includes(p.id))
})

const canSubmit = computed(() => {
  return form.value.tanggal_mcu && form.value.pegawai_ids.length > 0;
});

const toggleAllPegawai = (e) => {
  if (e.target.checked) {
    const newIds = filteredPegawai.value.map(p => p.id)
    form.value.pegawai_ids = [...new Set([...form.value.pegawai_ids, ...newIds])]
  } else {
    const filteredIds = filteredPegawai.value.map(p => p.id)
    form.value.pegawai_ids = form.value.pegawai_ids.filter(id => !filteredIds.includes(id))
  }
}

const togglePegawai = (id) => {
  const index = form.value.pegawai_ids.indexOf(id)
  if (index === -1) {
    form.value.pegawai_ids.push(id)
  } else {
    form.value.pegawai_ids.splice(index, 1)
  }
}

const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  const date = new Date(dateStr)
  return date.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

const submitSchedule = async () => {
  if (!canSubmit.value) return

  submitting.value = true
  try {
    const payload = {
      tanggal_mcu: form.value.tanggal_mcu,
      notes: form.value.notes,
      pegawai_ids: form.value.pegawai_ids
    }
    
    await api.post('/mcu/schedule', payload)
    
    toast.success(`${form.value.pegawai_ids.length} pegawai berhasil dijadwalkan.`)
    
    // Reset form and reload list
    form.value = { tanggal_mcu: '', notes: '', pegawai_ids: [] }
    searchQuery.value = ''
    activeTab.value = 'list'
    fetchMcus()
  } catch (error) {
    toast.error(error.response?.data?.error || 'Terjadi kesalahan saat menyimpan jadwal')
  } finally {
    submitting.value = false
  }
}

const deleteMcu = (id) => {
  mcuToDelete.value = id
  showDeleteModal.value = true
}

const executeDelete = async () => {
  if (!mcuToDelete.value) return
  
  try {
    await api.delete(`/mcu/${mcuToDelete.value}`)
    toast.success('Data MCU berhasil dibatalkan.')
    fetchMcus()
  } catch (error) {
    toast.error(error.response?.data?.error || 'Gagal membatalkan jadwal')
  } finally {
    showDeleteModal.value = false
    mcuToDelete.value = null
  }
}

const exportData = async () => {
  try {
    const response = await api.get('/mcu/export', { responseType: 'blob' })
    const url = window.URL.createObjectURL(new Blob([response.data]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', `data_mcu_${new Date().toISOString().split('T')[0]}.xlsx`)
    document.body.appendChild(link)
    link.click()
    link.remove()
    toast.success('File Excel berhasil diunduh')
  } catch (error) {
    toast.error('Tidak dapat mengekspor data')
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
  background-color: #cbd5e1;
  border-radius: 10px;
}
.custom-scrollbar:hover::-webkit-scrollbar-thumb {
  background-color: #94a3b8;
}
</style>
