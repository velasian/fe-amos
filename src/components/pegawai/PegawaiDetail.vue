<template>
  <div class="bg-white rounded-3xl shadow-sm border border-slate-200 flex flex-col overflow-hidden animate-fade-in-up">
    
    <!-- Top Header -->
    <div class="px-6 md:px-8 py-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white shrink-0">
      <div class="flex items-center gap-4">
        <button @click="$emit('close')" class="p-2 -ml-2 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-all">
          <PhArrowLeft :size="24" weight="bold" />
        </button>
        <div class="flex items-center gap-4">
          <div class="w-14 h-14 rounded-full bg-gradient-to-tr from-teal-500 to-emerald-500 text-white flex items-center justify-center font-bold shadow-md text-2xl border-4 border-teal-50">
            {{ employee?.name ? employee.name.charAt(0).toUpperCase() : '?' }}
          </div>
          <div>
            <h2 class="text-2xl font-extrabold text-slate-800 tracking-tight">{{ employee?.name || 'Nama Pegawai' }}</h2>
            <div class="flex items-center gap-2 mt-1">
              <span class="text-xs font-bold text-teal-700 bg-teal-50 border border-teal-100 px-2 py-0.5 rounded-md">{{ employee?.nrp || '-' }}</span>
              <span class="w-1 h-1 bg-slate-300 rounded-full"></span>
              <span class="text-xs font-medium text-slate-500">{{ employee?.position?.name || employee?.position || '-' }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Tab Navigation -->
      <div class="flex p-1 bg-slate-50 rounded-xl border border-slate-100 w-fit">
        <button 
          v-for="tab in tabs" 
          :key="tab"
          @click="activeTab = tab"
          class="px-5 py-2.5 text-sm font-bold rounded-lg transition-all flex items-center gap-2"
          :class="activeTab === tab ? 'bg-white text-teal-700 shadow-sm ring-1 ring-slate-900/5' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100/50'"
        >
          <component :is="getTabIcon(tab)" :size="18" :weight="activeTab === tab ? 'fill' : 'bold'" />
          {{ tab }}
        </button>
      </div>
    </div>

    <!-- Body Content -->
    <div class="p-6 md:p-8 w-full flex-1 overflow-y-auto bg-white relative">
      
      <!-- TAB 1: Biodata -->
      <transition name="fade" mode="out-in">
        <div v-if="activeTab === 'Biodata'" key="biodata" class="space-y-8 w-full pb-16">
          
          <div class="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
             <h3 class="text-lg font-extrabold text-slate-800">Detail Biodata</h3>
             <button v-if="!editMode.biodata" @click="toggleEdit('biodata')" class="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 hover:bg-slate-100 rounded-xl text-sm font-bold transition-colors border border-slate-200">
               <PhPencilSimple :size="16" weight="bold" /> Edit Biodata
             </button>
             <div v-else class="flex gap-2">
               <button @click="cancelEdit('biodata')" class="px-4 py-2 text-slate-500 hover:bg-slate-100 rounded-xl text-sm font-bold transition-colors">Batal</button>
               <button @click="saveEdit('biodata')" class="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-bold transition-colors shadow-sm">Simpan</button>
             </div>
          </div>

          <!-- Informasi Pribadi & Identitas -->
          <div>
            <h3 class="text-sm font-bold text-teal-700 uppercase tracking-widest mb-4 flex items-center gap-2">
              <PhUser :size="18" /> Informasi Pribadi & Identitas
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <DetailItem label="NIK (KTP)" :value="employee?.detail?.nik" v-model="form.nik" :edit-mode="editMode.biodata" />
              <DetailItem label="Tempat Lahir" :value="employee?.detail?.birth_place" v-model="form.birth_place" :edit-mode="editMode.biodata" />
              <DetailItem label="Tanggal Lahir" :value="formatDate(employee?.detail?.birth_date)" type="date" v-model="form.birth_date" :edit-mode="editMode.biodata" />
              <DetailItem label="Agama" :value="employee?.detail?.religion" type="select" :options="['Islam','Kristen','Katolik','Hindu','Buddha','Konghucu']" v-model="form.religion" :edit-mode="editMode.biodata" />
              <DetailItem label="Gol. Darah" :value="employee?.detail?.blood_type" type="select" :options="['A','B','AB','O']" v-model="form.blood_type" :edit-mode="editMode.biodata" />
              <DetailItem label="Status Pernikahan" :value="employee?.detail?.marital_status" type="select" :options="['Belum Menikah','Menikah','Cerai Hidup','Cerai Mati']" v-model="form.marital_status" :edit-mode="editMode.biodata" />
              <DetailItem label="Tgl Pernikahan" :value="formatDate(employee?.detail?.marriage_date)" type="date" v-model="form.marriage_date" :edit-mode="editMode.biodata" />
            </div>
          </div>

          <!-- Kontak & Alamat -->
          <div>
            <h3 class="text-sm font-bold text-teal-700 uppercase tracking-widest mb-4 flex items-center gap-2 pt-6 border-t border-slate-100">
              <PhPhoneCall :size="18" /> Kontak & Alamat
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <DetailItem label="No. Handphone" :value="employee?.detail?.phone_number || employee?.phone" v-model="form.phone_number" :edit-mode="editMode.biodata" />
              <DetailItem label="Email Pribadi" :value="employee?.detail?.personal_email || employee?.email" type="email" v-model="form.personal_email" :edit-mode="editMode.biodata" />
              <DetailItem label="Alamat KTP" :value="employee?.detail?.address_ktp" v-model="form.address_ktp" :edit-mode="editMode.biodata" class="md:col-span-2 lg:col-span-3 xl:col-span-4" />
              <DetailItem label="Alamat Domisili" :value="employee?.detail?.address_domicile" v-model="form.address_domicile" :edit-mode="editMode.biodata" class="md:col-span-2 lg:col-span-3 xl:col-span-4" />
            </div>
          </div>

          <!-- Keluarga & Darurat -->
          <div>
            <h3 class="text-sm font-bold text-teal-700 uppercase tracking-widest mb-4 flex items-center gap-2 pt-6 border-t border-slate-100">
              <PhUsers :size="18" /> Keluarga & Kontak Darurat
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <DetailItem label="Nama Ibu Kandung" :value="employee?.detail?.mother_name" v-model="form.mother_name" :edit-mode="editMode.biodata" />
              <DetailItem label="Nama Kontak Darurat" :value="employee?.detail?.emergency_name" v-model="form.emergency_name" :edit-mode="editMode.biodata" />
              <DetailItem label="Hubungan" :value="employee?.detail?.emergency_relation" type="select" :options="['Ayah','Ibu','Suami','Istri','Anak','Saudara']" v-model="form.emergency_relation" :edit-mode="editMode.biodata" />
              <DetailItem label="No. Telp Darurat" :value="employee?.detail?.emergency_phone" v-model="form.emergency_phone" :edit-mode="editMode.biodata" />
            </div>
          </div>

          <!-- Keuangan & BPJS -->
          <div>
            <h3 class="text-sm font-bold text-teal-700 uppercase tracking-widest mb-4 flex items-center gap-2 pt-6 border-t border-slate-100">
              <PhCreditCard :size="18" /> Keuangan & BPJS
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <DetailItem label="No. NPWP" :value="employee?.detail?.npwp_number" v-model="form.npwp_number" :edit-mode="editMode.biodata" />
              <DetailItem label="BPJS Kesehatan" :value="employee?.detail?.bpjs_kesehatan" v-model="form.bpjs_kesehatan" :edit-mode="editMode.biodata" />
              <DetailItem label="BPJS Ketenagakerjaan" :value="employee?.detail?.bpjs_tenaga_kerja" v-model="form.bpjs_tenaga_kerja" :edit-mode="editMode.biodata" />
              <DetailItem label="Nama Bank" :value="employee?.detail?.bank_name" v-model="form.bank_name" :edit-mode="editMode.biodata" />
              <DetailItem label="No. Rekening" :value="employee?.detail?.bank_account" v-model="form.bank_account" :edit-mode="editMode.biodata" />
              <DetailItem label="Atas Nama Rekening" :value="employee?.detail?.bank_account_name" v-model="form.bank_account_name" :edit-mode="editMode.biodata" />
            </div>
          </div>

          <!-- Fisik & Seragam -->
          <div>
            <h3 class="text-sm font-bold text-teal-700 uppercase tracking-widest mb-4 flex items-center gap-2 pt-6 border-t border-slate-100">
              <PhTShirt :size="18" /> Fisik & Seragam
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <DetailItem label="Tinggi Badan (cm)" :value="employee?.detail?.height ? employee.detail.height + ' cm' : null" type="number" v-model="form.height" :edit-mode="editMode.biodata" />
              <DetailItem label="Berat Badan (kg)" :value="employee?.detail?.weight ? employee.detail.weight + ' kg' : null" type="number" v-model="form.weight" :edit-mode="editMode.biodata" />
              <DetailItem label="Ukuran Baju" :value="employee?.detail?.shirt_size" type="select" :options="['S','M','L','XL','XXL','XXXL']" v-model="form.shirt_size" :edit-mode="editMode.biodata" />
              <DetailItem label="Ukuran Celana" :value="employee?.detail?.pants_size" type="number" v-model="form.pants_size" :edit-mode="editMode.biodata" />
              <DetailItem label="Ukuran Sepatu" :value="employee?.detail?.shoe_size" type="number" v-model="form.shoe_size" :edit-mode="editMode.biodata" />
            </div>
          </div>

        </div>

        <!-- TAB 2: Kepegawaian -->
        <div v-else-if="activeTab === 'Kepegawaian'" key="kepegawaian" class="space-y-8 w-full pb-16">
          
          <div class="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
             <h3 class="text-lg font-extrabold text-slate-800">Data Kepegawaian</h3>
             <button v-if="!editMode.kepegawaian" @click="toggleEdit('kepegawaian')" class="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 hover:bg-slate-100 rounded-xl text-sm font-bold transition-colors border border-slate-200">
               <PhPencilSimple :size="16" weight="bold" /> Edit Data
             </button>
             <div v-else class="flex gap-2">
               <button @click="cancelEdit('kepegawaian')" class="px-4 py-2 text-slate-500 hover:bg-slate-100 rounded-xl text-sm font-bold transition-colors">Batal</button>
               <button @click="saveEdit('kepegawaian')" class="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-bold transition-colors shadow-sm">Simpan</button>
             </div>
          </div>

          <div>
            <h3 class="text-sm font-bold text-teal-700 uppercase tracking-widest mb-4 flex items-center gap-2">
              <PhIdentificationBadge :size="18" /> Data Karyawan
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <DetailItem label="NRP" :value="employee?.nrp" v-model="form.nrp" :edit-mode="editMode.kepegawaian" />
              <DetailItem label="NFC UID" :value="employee?.nfc_uid" v-model="form.nfc_uid" :edit-mode="editMode.kepegawaian" />
              <DetailItem label="Status Karyawan" :value="employee?.status" type="select" :options="['AKTIF','RESIGN','TERMINATED']" v-model="form.status" :edit-mode="editMode.kepegawaian" />
              <DetailItem label="Tanggal Bergabung" :value="formatDate(employee?.join_date)" type="date" v-model="form.join_date" :edit-mode="editMode.kepegawaian" />
            </div>
          </div>

          <!-- Posisi & Penempatan -->
          <div>
            <h3 class="text-sm font-bold text-teal-700 uppercase tracking-widest mb-4 flex items-center gap-2 pt-6 border-t border-slate-100">
              <PhBriefcase :size="18" /> Posisi & Penempatan
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <!-- Jika mode read, tampilkan nama jabatan, jika mode edit tampilkan select ID -->
              <DetailItem v-if="!editMode.kepegawaian" label="Jabatan" :value="employee?.position?.name || employee?.position" />
              <DetailItem v-else label="Jabatan (ID)" :value="employee?.position_id" type="number" v-model="form.position_id" :edit-mode="true" />
              
              <DetailItem v-if="!editMode.kepegawaian" label="Departemen" :value="employee?.department?.name || employee?.department" />
              <DetailItem v-else label="Departemen (ID)" :value="employee?.department_id" type="number" v-model="form.department_id" :edit-mode="true" />
              
              <DetailItem v-if="!editMode.kepegawaian" label="Job Site" :value="employee?.job_site?.name || employee?.jobSite" />
              <DetailItem v-else label="Job Site (ID)" :value="employee?.job_site_id" type="number" v-model="form.job_site_id" :edit-mode="true" />
            </div>
          </div>
        </div>

        <!-- TAB 3: Kontrak -->
        <div v-else-if="activeTab === 'Kontrak'" key="kontrak" class="space-y-6">
          <div class="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
             <h3 class="text-lg font-extrabold text-slate-800">Manajemen Kontrak</h3>
             <button class="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold transition-colors shadow-sm">
               <PhPlus :size="16" weight="bold" /> Tambah Kontrak
             </button>
          </div>
          
          <div class="overflow-hidden border border-slate-200 rounded-xl">
             <table class="w-full text-left text-sm whitespace-nowrap">
                <thead class="bg-slate-50 border-b border-slate-200">
                   <tr>
                      <th class="px-5 py-4 font-semibold text-slate-600">No. SK / Dokumen</th>
                      <th class="px-5 py-4 font-semibold text-slate-600">Tipe Kontrak</th>
                      <th class="px-5 py-4 font-semibold text-slate-600">Mulai</th>
                      <th class="px-5 py-4 font-semibold text-slate-600">Selesai</th>
                      <th class="px-5 py-4 font-semibold text-slate-600 text-right">Aksi</th>
                   </tr>
                </thead>
                <tbody>
                   <tr v-for="c in employee?.contract_history" :key="c.id" class="border-b border-slate-100 last:border-0 hover:bg-slate-50 group transition-colors">
                      <td class="px-5 py-4 font-bold text-slate-800">{{ c.decree_number }}</td>
                      <td class="px-5 py-4 text-slate-600">{{ c.contract_type?.name }}</td>
                      <td class="px-5 py-4 text-slate-600">{{ formatDate(c.start_date) }}</td>
                      <td class="px-5 py-4 text-slate-600">{{ c.end_date ? formatDate(c.end_date) : 'Permanen' }}</td>
                      <td class="px-5 py-4 text-right">
                         <div class="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button class="p-1.5 text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"><PhPencilSimple :size="16" weight="bold" /></button>
                           <button class="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"><PhTrash :size="16" weight="bold" /></button>
                         </div>
                      </td>
                   </tr>
                   <tr v-if="!employee?.contract_history || employee?.contract_history.length === 0">
                      <td colspan="5" class="px-5 py-10 text-center text-slate-400">Belum ada riwayat kontrak yang terdata.</td>
                   </tr>
                </tbody>
             </table>
          </div>
        </div>

        <!-- TAB 4: Berkas Dokumen -->
        <div v-else-if="activeTab === 'Dokumen'" key="dokumen" class="space-y-6">
          <div class="flex items-center justify-between mb-2">
            <h3 class="text-sm font-bold text-teal-800 uppercase tracking-wider flex items-center gap-2">
              <PhFolderNotchOpen :size="18" class="text-teal-600" /> Arsip Digital & Berkas
            </h3>
          </div>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            <DocumentCard title="Kartu Tanda Penduduk" short="KTP" status="empty" />
            <DocumentCard title="Kartu Keluarga" short="KK" status="empty" />
            <DocumentCard title="NPWP" short="NPWP" status="empty" />
            <DocumentCard title="Surat Izin Mengemudi" short="SIM" status="empty" />
            <DocumentCard title="BPJS Kesehatan" short="BPJS KES" status="empty" />
            <DocumentCard title="BPJS Ketenagakerjaan" short="BPJS TK" status="empty" />
          </div>
        </div>
      </transition>
    </div>

  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { 
  PhArrowLeft, PhUser, PhBriefcase, PhFolderNotchOpen, 
  PhIdentificationBadge, PhFileText, PhTShirt, PhCreditCard, PhPhoneCall,
  PhUsers, PhPencilSimple, PhPlus, PhTrash
} from '@phosphor-icons/vue'
import DetailItem from './fragments/DetailItem.vue'
import DocumentCard from './fragments/DocumentCard.vue'

const props = defineProps({
  employee: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['close', 'save'])

const tabs = ['Biodata', 'Kepegawaian', 'Kontrak', 'Dokumen']
const activeTab = ref('Biodata')

const editMode = reactive({
  biodata: false,
  kepegawaian: false
})

const form = reactive({})

const toggleEdit = (tab) => {
  // Salin data ke form sebelum edit
  if (tab === 'biodata') {
    const d = props.employee?.detail || {}
    Object.assign(form, {
      nik: d.nik, birth_place: d.birth_place, birth_date: d.birth_date ? d.birth_date.split('T')[0] : '',
      religion: d.religion, blood_type: d.blood_type, marital_status: d.marital_status, marriage_date: d.marriage_date ? d.marriage_date.split('T')[0] : '',
      phone_number: d.phone_number || props.employee?.phone, personal_email: d.personal_email || props.employee?.email,
      address_ktp: d.address_ktp, address_domicile: d.address_domicile,
      mother_name: d.mother_name, emergency_name: d.emergency_name, emergency_relation: d.emergency_relation, emergency_phone: d.emergency_phone,
      npwp_number: d.npwp_number, bpjs_kesehatan: d.bpjs_kesehatan, bpjs_tenaga_kerja: d.bpjs_tenaga_kerja,
      bank_name: d.bank_name, bank_account: d.bank_account, bank_account_name: d.bank_account_name,
      height: d.height, weight: d.weight, shirt_size: d.shirt_size, pants_size: d.pants_size, shoe_size: d.shoe_size
    })
  } else if (tab === 'kepegawaian') {
    const e = props.employee || {}
    Object.assign(form, {
      nrp: e.nrp, nfc_uid: e.nfc_uid, status: e.status, join_date: e.join_date ? e.join_date.split('T')[0] : '',
      position_id: e.position_id, department_id: e.department_id, job_site_id: e.job_site_id
    })
  }
  editMode[tab] = true
}

const cancelEdit = (tab) => {
  editMode[tab] = false
}

const saveEdit = (tab) => {
  console.log('Menyimpan data:', tab, form)
  // TODO: Implementasi panggil API update
  alert('Data berhasil disimpan secara lokal!')
  editMode[tab] = false
  emit('save', form)
}

const getTabIcon = (tab) => {
  if (tab === 'Biodata') return PhUser
  if (tab === 'Kepegawaian') return PhBriefcase
  if (tab === 'Kontrak') return PhFileText
  return PhFolderNotchOpen
}

const formatBirth = (place, date) => {
  if (!place && !date) return null
  const formattedDate = formatDate(date)
  if (place && formattedDate !== '-') return `${place}, ${formattedDate}`
  if (place) return place
  return formattedDate
}

const formatDate = (dateString) => {
  if (!dateString) return '-'
  const d = new Date(dateString)
  if (isNaN(d.getTime())) return '-'
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des']
  return `${d.getDate().toString().padStart(2, '0')} ${months[d.getMonth()]} ${d.getFullYear()}`
}
</script>

<style scoped>
.animate-fade-in-up {
  animation: fadeInUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(5px);
}

/* Custom Scrollbar */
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
