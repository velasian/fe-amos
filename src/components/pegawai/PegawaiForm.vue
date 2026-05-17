<template>
  <div class="bg-white rounded-3xl shadow-sm border border-slate-200 flex flex-col overflow-hidden animate-fade-in-up">
    
    <!-- Top Header -->
    <div class="px-6 md:px-8 py-5 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
      <div class="flex items-center gap-4">
        <button @click="closeForm" class="p-2 -ml-2 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-all">
          <PhArrowLeft :size="24" weight="bold" />
        </button>
        <div>
          <h2 class="text-xl font-extrabold text-slate-800 tracking-tight">Tambah Pegawai</h2>
          <p class="text-slate-500 text-sm mt-0.5">Lengkapi profil, posisi, dan data kontrak secara keseluruhan</p>
        </div>
      </div>
    </div>

    <!-- Form Body (Single Page, 3 Columns for wide screens) -->
    <div class="p-6 md:p-8 w-full flex-1 overflow-y-auto bg-slate-50/30">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
        
        <!-- KOLOM 1: Akun & Identitas -->
        <div class="space-y-5">
          <div class="flex items-center gap-2.5 pb-3 border-b border-slate-200/60">
            <div class="p-1.5 bg-teal-50 text-teal-600 rounded-lg"><PhIdentificationBadge :size="20" weight="duotone" /></div>
            <h3 class="font-bold text-slate-800">1. Akun & Identitas</h3>
          </div>
          
          <div class="space-y-4">
            <div class="space-y-1.5">
              <label class="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">Nama Lengkap <span class="text-rose-500">*</span></label>
              <input v-model="form.name" type="text" placeholder="Ketik nama lengkap..." class="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all font-medium text-slate-700 uppercase">
            </div>

            <div class="space-y-1.5">
              <label class="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">Nomor Induk (NRP) <span class="text-rose-500">*</span></label>
              <input v-model="form.nrp" type="text" placeholder="AM123456" class="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all font-medium text-slate-700 uppercase">
            </div>

            <div class="space-y-1.5">
              <label class="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">Email <span class="text-rose-500">*</span></label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <PhEnvelopeSimple :size="16" />
                </div>
                <input v-model="form.email" type="email" placeholder="email@domain.com" class="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all font-medium text-slate-700">
              </div>
            </div>

            <div class="space-y-1.5">
              <label class="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">Password <span class="text-rose-500">*</span></label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <PhLockKey :size="16" />
                </div>
                <input v-model="form.password" :type="showPassword ? 'text' : 'password'" placeholder="••••••••" class="w-full pl-9 pr-10 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all font-medium text-slate-700">
                <button @click="showPassword = !showPassword" class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600">
                  <PhEye v-if="!showPassword" :size="18" />
                  <PhEyeSlash v-else :size="18" />
                </button>
              </div>
            </div>

            <div class="space-y-1.5">
              <label class="text-xs font-bold text-slate-500 uppercase tracking-wider">Jenis Kelamin <span class="text-rose-500">*</span></label>
              <div class="flex gap-3">
                <label class="relative flex-1 flex items-center gap-2 p-3 border rounded-xl cursor-pointer transition-all"
                       :class="form.gender === 'M' ? 'border-teal-500 bg-teal-50 text-teal-800 ring-1 ring-teal-500' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'">
                  <input type="radio" v-model="form.gender" value="M" class="hidden">
                  <PhGenderMale :size="18" :weight="form.gender === 'M' ? 'bold' : 'regular'" />
                  <span class="text-sm font-semibold">Laki-laki</span>
                </label>
                <label class="relative flex-1 flex items-center gap-2 p-3 border rounded-xl cursor-pointer transition-all"
                       :class="form.gender === 'F' ? 'border-teal-500 bg-teal-50 text-teal-800 ring-1 ring-teal-500' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'">
                  <input type="radio" v-model="form.gender" value="F" class="hidden">
                  <PhGenderFemale :size="18" :weight="form.gender === 'F' ? 'bold' : 'regular'" />
                  <span class="text-sm font-semibold">Perempuan</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        <!-- KOLOM 2: Penempatan & Posisi -->
        <div class="space-y-5">
          <div class="flex items-center gap-2.5 pb-3 border-b border-slate-200/60">
            <div class="p-1.5 bg-teal-50 text-teal-600 rounded-lg"><PhBriefcase :size="20" weight="duotone" /></div>
            <h3 class="font-bold text-slate-800">2. Penempatan Kerja</h3>
          </div>

          <div class="space-y-4">
            <div class="space-y-1.5 relative">
              <label class="text-xs font-bold text-slate-500 uppercase tracking-wider">Jabatan <span class="text-rose-500">*</span></label>
              <BaseSelect 
                v-model="form.positionId" 
                :options="positionOptions" 
                placeholder="-- Pilih Jabatan --"
                @change="autoFillDepartment"
              />
            </div>

            <div class="space-y-1.5">
              <label class="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                Departemen <span class="text-[10px] bg-slate-200 text-slate-500 px-2 py-0.5 rounded-full normal-case tracking-normal">Otomatis</span>
              </label>
              <input type="text" :value="form.departmentName" disabled placeholder="Terisi dari jabatan" class="w-full px-4 py-2.5 bg-slate-100/50 border border-slate-200 rounded-xl text-sm font-medium text-slate-500 cursor-not-allowed">
            </div>

            <div class="space-y-1.5 relative">
              <label class="text-xs font-bold text-slate-500 uppercase tracking-wider">Lokasi Job Site <span class="text-rose-500">*</span></label>
              <BaseSelect 
                v-model="form.jobSiteId" 
                :options="jobSiteOptions" 
                placeholder="-- Pilih Lokasi --"
              />
            </div>

            <div class="p-4 bg-blue-50/50 border border-blue-100 rounded-xl mt-2">
              <p class="text-xs text-blue-800 leading-relaxed font-medium">
                Departemen akan langsung disesuaikan dengan posisi. Penempatan Job Site juga akan menentukan batasan akses (Geofencing) absensi nantinya.
              </p>
            </div>
          </div>
        </div>

        <!-- KOLOM 3: Kontrak & Validasi -->
        <div class="space-y-5">
          <div class="flex items-center gap-2.5 pb-3 border-b border-slate-200/60">
            <div class="p-1.5 bg-teal-50 text-teal-600 rounded-lg"><PhFileText :size="20" weight="duotone" /></div>
            <h3 class="font-bold text-slate-800">3. Data Kontrak</h3>
          </div>

          <div class="space-y-4">
            <div class="space-y-1.5 relative">
              <label class="text-xs font-bold text-slate-500 uppercase tracking-wider">Status Kontrak <span class="text-rose-500">*</span></label>
              <BaseSelect 
                v-model="form.contractTypeId" 
                :options="contractTypeOptions" 
                placeholder="-- Tipe Kontrak --"
              />
            </div>

            <div class="space-y-1.5">
              <label class="text-xs font-bold text-slate-500 uppercase tracking-wider">No. Dokumen / SK</label>
              <input v-model="form.contractNo" type="text" placeholder="Masukkan nomor surat..." class="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all font-medium text-slate-700 uppercase">
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1.5">
                <label class="text-xs font-bold text-slate-500 uppercase tracking-wider">Tgl Mulai <span class="text-rose-500">*</span></label>
                <input v-model="form.contractStart" type="date" class="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all font-medium text-slate-700">
              </div>
              <div class="space-y-1.5">
                <label class="text-xs font-bold text-slate-500 uppercase tracking-wider">Tgl Selesai</label>
                <input v-model="form.contractEnd" type="date" class="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all font-medium text-slate-700">
              </div>
            </div>

            <!-- Validation Info -->
            <div v-if="isValid" class="mt-4 flex items-center justify-center gap-2 p-3 bg-emerald-50 text-emerald-700 font-bold text-sm rounded-xl border border-emerald-200">
              <PhCheckCircle :size="18" weight="fill" />
              Data Wajib Terpenuhi
            </div>
            <div v-else class="mt-4 flex items-center justify-center gap-2 p-3 bg-amber-50 text-amber-700 font-bold text-sm rounded-xl border border-amber-200">
              <PhWarningCircle :size="18" weight="fill" />
              Lengkapi Isian Wajib (*)
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- Bottom Footer Actions -->
    <div class="px-6 md:px-8 py-5 bg-white border-t border-slate-100 flex items-center justify-between shrink-0">
      <button @click="closeForm" class="px-6 py-2.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl font-bold transition-all">
        Batal
      </button>

      <button @click="submit" :disabled="!isValid" :class="isValid ? 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 hover:-translate-y-0.5 shadow-sm hover:shadow-md hover:shadow-teal-500/30' : 'bg-slate-200 text-slate-400 cursor-not-allowed'" class="flex items-center gap-2 px-8 py-2.5 text-white rounded-xl font-bold transition-all">
        <PhCheck :size="18" weight="bold" />
        Simpan Pegawai Baru
      </button>
    </div>

  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { 
  PhArrowLeft, PhCheck, PhCheckCircle, PhWarningCircle,
  PhEnvelopeSimple, PhLockKey, PhEye, PhEyeSlash,
  PhIdentificationBadge, PhBriefcase, PhFileText,
  PhGenderMale, PhGenderFemale
} from '@phosphor-icons/vue'
import BaseSelect from '../common/BaseSelect.vue'

const emit = defineEmits(['close', 'submit'])
const showPassword = ref(false)

const form = reactive({
  name: '',
  nrp: '',
  email: '',
  password: '',
  gender: '',
  positionId: '',
  departmentName: '',
  jobSiteId: '',
  contractTypeId: '',
  contractNo: '',
  contractStart: '',
  contractEnd: ''
})

// Simple validation computed property
const isValid = computed(() => {
  return form.name && form.nrp && form.email && form.password && form.gender && 
         form.positionId && form.jobSiteId && form.contractTypeId && form.contractStart
})

// Mock Data Masters (Nanti diganti API)
const positions = ref([
  { id: 1, name: 'DRIVER', departmentName: 'OPERATION' },
  { id: 2, name: 'OPERATOR EXCAVATOR', departmentName: 'OPERATION' },
  { id: 3, name: 'HR ADMIN', departmentName: 'HUMAN CAPITAL' },
])

const jobSites = ref([
  { id: 1, name: 'BRE' },
  { id: 2, name: 'AGMR BLOK 2' },
  { id: 3, name: 'HO JAKARTA' },
])

const contractTypes = ref([
  { id: 1, name: 'Kontrak I' },
  { id: 2, name: 'Kontrak II' },
  { id: 3, name: 'PKWTT (Tetap)' },
])

// Mapped options for BaseSelect
const positionOptions = computed(() => positions.value.map(p => ({ value: p.id, label: p.name })))
const jobSiteOptions = computed(() => jobSites.value.map(s => ({ value: s.id, label: s.name })))
const contractTypeOptions = computed(() => contractTypes.value.map(c => ({ value: c.id, label: c.name })))

const autoFillDepartment = () => {
  const pos = positions.value.find(p => p.id === form.positionId)
  if (pos) {
    form.departmentName = pos.departmentName
  }
}

const submit = () => {
  if (!isValid.value) {
    alert('Mohon lengkapi seluruh isian wajib (berbintang merah).')
    return
  }
  emit('submit', { ...form })
}

const closeForm = () => {
  emit('close')
}
</script>

<style scoped>
.animate-fade-in-up {
  animation: fadeInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Scrollbar Minimalis */
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}
::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>
