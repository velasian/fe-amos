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
              <DetailItem v-if="!editMode.kepegawaian" label="Jabatan" :value="employee?.position?.name || employee?.position" />
              <DetailItem v-else label="Jabatan" :value="employee?.position_id" type="select" :options="positionOptions" v-model="form.position_id" :edit-mode="true" />
              
              <DetailItem v-if="!editMode.kepegawaian" label="Departemen" :value="employee?.department?.name || employee?.department" />
              <DetailItem v-else label="Departemen" :value="employee?.department_id" type="select" :options="departmentOptions" v-model="form.department_id" :edit-mode="true" />
              
              <DetailItem v-if="!editMode.kepegawaian" label="Job Site" :value="employee?.job_site?.name || employee?.jobSite" />
              <DetailItem v-else label="Job Site" :value="employee?.job_site_id" type="select" :options="jobSiteOptions" v-model="form.job_site_id" :edit-mode="true" />
            </div>
          </div>
        </div>

        <!-- TAB 3: Kontrak -->
        <div v-else-if="activeTab === 'Kontrak'" key="kontrak" class="space-y-6">
          <div class="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
             <h3 class="text-lg font-extrabold text-slate-800">Manajemen Kontrak</h3>
             <button @click="openAddContractModal" class="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold transition-colors shadow-sm">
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
                      <td class="px-5 py-4 text-slate-600">{{ isPermanent(c.end_date) ? 'Permanen' : formatDate(c.end_date) }}</td>
                      <td class="px-5 py-4 text-right">
                         <div class="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button @click="openEditContractModal(c)" class="p-1.5 text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"><PhPencilSimple :size="16" weight="bold" /></button>
                           <button @click="confirmDeleteContract(c.id)" class="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"><PhTrash :size="16" weight="bold" /></button>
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
            <!-- Indikator loading saat sedang mengambil/mengunggah dokumen -->
            <span v-if="docLoading" class="text-xs font-medium text-teal-600 animate-pulse">Memproses...</span>
          </div>
          
          <!-- Grid kartu dokumen, setiap kartu memanggil handleDocumentUpload saat file diunggah -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            <DocumentCard 
              v-for="doc in documentTypes" 
              :key="doc.category"
              :title="doc.title" 
              :short="doc.short" 
              :status="getDocStatus(doc.category)"
              :date="getDocDate(doc.category)"
              :doc="uploadedDocs[doc.category]"
              @upload="handleDocumentUpload($event, doc.category)"
              @view="handleViewDoc(doc.category)"
              @download="handleDownloadDoc(doc.category)"
            />
          </div>

          <!-- Modal Preview Gambar -->
          <transition name="fade">
            <div v-if="previewDoc" class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-900/90 backdrop-blur-sm" @click="previewDoc = null">
              <div class="relative w-full max-w-4xl max-h-full flex flex-col items-center justify-center animate-fade-in-up" @click.stop>
                <button @click="previewDoc = null" class="absolute -top-12 right-0 text-white hover:text-teal-400 bg-slate-800/50 hover:bg-slate-800 p-2 rounded-full transition-all">
                  <PhX :size="24" weight="bold" />
                </button>
                <img :src="previewDoc.public_url" class="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl ring-4 ring-white/10" alt="Preview Gambar" />
                <div class="mt-6 text-white text-center">
                  <h4 class="text-xl font-bold tracking-wide">{{ documentTypes.find(d => d.category === previewDoc.category)?.title || previewDoc.file_name }}</h4>
                  <button @click="handleDownloadDoc(previewDoc.category)" class="mt-4 inline-flex items-center gap-2 px-6 py-3 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-teal-900/50 hover:-translate-y-0.5">
                    <PhDownloadSimple :size="18" weight="bold" /> Unduh Dokumen
                  </button>
                </div>
              </div>
            </div>
          </transition>
        </div>
      </transition>
    </div>

    <!-- Modal Manajemen Kontrak -->
    <!-- Modal Manajemen Kontrak -->
    <AmosModal 
      v-model="showContractModal" 
      :title="isEditingContract ? 'Edit Kontrak' : 'Tambah Kontrak'"
    >
      <div class="space-y-4">
        <div>
          <label class="block text-xs font-semibold text-slate-500 mb-1.5 ml-1">Tipe Kontrak</label>
          <BaseSelect 
            v-model="contractForm.contract_type_id" 
            :options="contractTypeOptions" 
            placeholder="Pilih Tipe Kontrak" 
          />
        </div>
        
        <AmosInput 
          label="No SK / Kontrak" 
          type="text" 
          v-model="contractForm.decree_number" 
          placeholder="Masukkan nomor surat..." 
        />
        
        <div class="grid grid-cols-2 gap-4">
          <AmosInput 
            label="Tanggal Mulai" 
            type="date" 
            v-model="contractForm.start_date" 
          />
          <AmosInput 
            v-if="!isContractTypePermanent"
            label="Tanggal Selesai" 
            type="date" 
            v-model="contractForm.end_date" 
          />
        </div>
      </div>
      
      <template #footer>
        <AmosButton variant="outline" @click="showContractModal = false">Batal</AmosButton>
        <AmosButton variant="primary" @click="saveContract" :loading="saving">
          {{ saving ? 'Menyimpan...' : 'Simpan Kontrak' }}
        </AmosButton>
      </template>
    </AmosModal>

  </div>
</template>

<script setup>
import { ref, reactive, watch, onMounted, computed } from 'vue'
import { 
  PhArrowLeft, PhUser, PhBriefcase, PhFolderNotchOpen, 
  PhIdentificationBadge, PhFileText, PhTShirt, PhCreditCard, PhPhoneCall,
  PhUsers, PhPencilSimple, PhPlus, PhTrash, PhX, PhDownloadSimple
} from '@phosphor-icons/vue'
import DetailItem from './fragments/DetailItem.vue'
import DocumentCard from './fragments/DocumentCard.vue'
import AmosModal from '../ui/AmosModal.vue'
import AmosInput from '../ui/AmosInput.vue'
import AmosButton from '../ui/AmosButton.vue'
import BaseSelect from '../common/BaseSelect.vue'
import api from '../../api/axios' // HTTP client untuk berkomunikasi dengan backend API
import { useToastStore } from '../../stores/toast' // Store untuk menampilkan notifikasi toast
import imageCompression from 'browser-image-compression' // Library untuk kompresi gambar

// Inisialisasi toast store agar bisa menampilkan pesan sukses/error ke pengguna
const toast = useToastStore()

const props = defineProps({
  employee: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['close', 'save', 'refresh'])

const tabs = ['Biodata', 'Kepegawaian', 'Kontrak', 'Dokumen']
const activeTab = ref('Biodata')

const editMode = reactive({
  biodata: false,
  kepegawaian: false
})

const form = reactive({})

// State Master Data
const contractTypes = ref([])
const positions = ref([])
const departments = ref([])
const jobSites = ref([])

onMounted(async () => {
  try {
    const [ctRes, posRes, deptRes, siteRes] = await Promise.all([
      api.get('/masters/contract-types'),
      api.get('/masters/positions'),
      api.get('/masters/departments'),
      api.get('/masters/job-sites')
    ])
    contractTypes.value = ctRes.data?.data || []
    positions.value = posRes.data?.data || []
    departments.value = deptRes.data?.data || []
    jobSites.value = siteRes.data?.data || []
  } catch (err) {
    console.error('Failed to fetch master data', err)
  }
})

// Options untuk Dropdown Edit Kepegawaian
const positionOptions = computed(() => positions.value.map(p => ({ value: p.id, label: p.name })))
const departmentOptions = computed(() => departments.value.map(d => ({ value: d.id, label: d.name })))
const jobSiteOptions = computed(() => jobSites.value.map(s => ({ value: s.id, label: s.name })))

// =============================================
// DOKUMEN: State & Konfigurasi
// =============================================

// Daftar jenis dokumen yang ditampilkan sebagai kartu di tab Dokumen.
// Setiap item memiliki: title (nama lengkap), short (singkatan), category (kunci API).
const documentTypes = [
  { title: 'Kartu Tanda Penduduk', short: 'KTP', category: 'ktp' },
  { title: 'Kartu Keluarga', short: 'KK', category: 'kk' },
  { title: 'NPWP', short: 'NPWP', category: 'npwp' },
  { title: 'Surat Izin Mengemudi', short: 'SIM', category: 'sim' },
  { title: 'BPJS Kesehatan', short: 'BPJS KES', category: 'bpjs_kesehatan' },
  { title: 'BPJS Ketenagakerjaan', short: 'BPJS TK', category: 'bpjs_ketenagakerjaan' },
]

// State untuk menyimpan file dokumen yang sudah terupload (dari API)
const uploadedDocs = ref({})
// State loading saat proses upload/fetch dokumen
const docLoading = ref(false)
// State untuk menyimpan data dokumen yang sedang di-preview
const previewDoc = ref(null)

// Mengambil data dokumen dari API saat tab Dokumen dibuka.
// Menggunakan `watch` agar data hanya di-fetch saat tab aktif berubah ke 'Dokumen'.
watch(activeTab, async (newTab) => {
  if (newTab === 'Dokumen' && props.employee?.id) {
    await fetchDocuments()
  }
})

/**
 * fetchDocuments — Mengambil semua file dokumen milik pegawai dari backend.
 * Endpoint: GET /files?entity_type=employee&entity_id={id}
 * Hasilnya disimpan ke `uploadedDocs` sebagai map { category: fileData }
 */
const fetchDocuments = async () => {
  try {
    docLoading.value = true
    // Panggil API untuk mengambil semua file yang terkait dengan pegawai ini
    const response = await api.get('/files', {
      params: {
        entity_type: 'employee',   // Tipe entitas = pegawai
        entity_id: props.employee.id // ID pegawai yang sedang dilihat
      }
    })
    // Konversi array file menjadi object map berdasarkan category untuk lookup cepat O(1)
    const files = response.data?.data || []
    const docsMap = {}
    files.forEach(file => {
      // Jika ada lebih dari satu file per kategori, simpan yang terbaru (terakhir di array)
      docsMap[file.category] = file
    })
    uploadedDocs.value = docsMap
  } catch (err) {
    console.error('Gagal mengambil dokumen:', err)
  } finally {
    docLoading.value = false
  }
}

/**
 * getDocStatus — Menentukan status tampilan kartu dokumen berdasarkan apakah file sudah ada.
 * @param {string} category - Kategori dokumen (misal: 'ktp', 'npwp')
 * @returns {string} 'verified' jika sudah ada file, 'empty' jika belum
 */
const getDocStatus = (category) => {
  return uploadedDocs.value[category] ? 'verified' : 'empty'
}

/**
 * getDocDate — Mengambil tanggal upload file untuk ditampilkan di kartu.
 * @param {string} category - Kategori dokumen
 * @returns {string|null} Tanggal upload dalam format lokal, atau null jika belum ada
 */
const getDocDate = (category) => {
  const doc = uploadedDocs.value[category]
  if (!doc) return null
  // Konversi ISO date string ke format tanggal lokal Indonesia
  return formatDate(doc.created_at)
}

/**
 * handleDocumentUpload — Menangani event upload file dari komponen DocumentCard.
 * Mengirim file ke backend via POST /files/upload (multipart/form-data).
 * @param {Object} payload - Object berisi { file: File, docType: string } dari DocumentCard
 * @param {string} category - Kategori dokumen untuk penyimpanan di MinIO
 */
const handleDocumentUpload = async (payload, category) => {
  // Validasi: pastikan employee ID tersedia sebelum upload
  if (!props.employee?.id) {
    toast.error('Data pegawai belum dimuat')
    return
  }

  try {
    docLoading.value = true
    
    let fileToUpload = payload.file
    
    let toastId = null
    // Kompres otomatis jika file adalah gambar (untuk menghemat storage MinIO)
    if (fileToUpload.type.startsWith('image/')) {
      toastId = toast.info('Mengompresi gambar... 0%', 'Memproses File', 10000)
      const options = {
        maxSizeMB: 1,          // Maksimal 1MB
        maxWidthOrHeight: 1920, // Dimensi maksimal 1920px (FHD)
        useWebWorker: true,
        onProgress: (progress) => {
          if (toastId) {
            toast.update(toastId, `Mengompresi gambar... ${progress}%`)
          }
        }
      }
      try {
        fileToUpload = await imageCompression(fileToUpload, options)
        if (toastId) toast.update(toastId, 'Kompresi selesai, mengirim ke server... 100%')
      } catch (error) {
        console.warn('Kompresi gambar gagal, menggunakan file asli', error)
        if (toastId) toast.update(toastId, 'Kompresi dilewati, mengirim file asli...')
      }
    } else {
      toastId = toast.info('Menyiapkan dokumen untuk diunggah...', 'Memproses File', 10000)
    }

    // Siapkan FormData untuk mengirim file (multipart/form-data)
    const formData = new FormData()
    formData.append('file', fileToUpload, payload.file.name) // Explicit filename needed for Blob from imageCompression
    formData.append('entity_type', 'employee')      // Tipe entitas = pegawai
    formData.append('entity_id', props.employee.id)  // ID pegawai pemilik dokumen
    formData.append('category', category)            // Kategori dokumen (ktp, npwp, dll)

    // Kirim ke backend dengan FormData murni, biarkan axios mengatur header dan boundary
    const response = await api.post('/files/upload', formData)

    // Simpan hasil upload ke state lokal agar kartu langsung berubah status
    if (response.data?.data) {
      uploadedDocs.value[category] = response.data.data
    }

    // Tampilkan notifikasi sukses ke pengguna, dan buang toast lama
    if (toastId) toast.remove(toastId)
    toast.success(`Dokumen ${payload.docType} berhasil diunggah`)
  } catch (err) {
    // Tampilkan pesan error dari backend, atau fallback ke pesan umum
    const msg = err.response?.data?.message || 'Gagal mengunggah dokumen'
    toast.error(msg)
    console.error('Upload error:', err)
  } finally {
    docLoading.value = false
  }
}

/**
 * handleViewDoc — Membuka file dokumen di tab baru browser.
 * Menggunakan presigned URL dari MinIO agar file bisa diakses sementara (15 menit).
 * @param {string} category - Kategori dokumen yang ingin dilihat
 */
const handleViewDoc = async (category) => {
  const doc = uploadedDocs.value[category]
  if (!doc) return
  
  // Jika file adalah gambar, tampilkan di modal preview
  const ext = doc.file_type?.toLowerCase() || ''
  if (ext === '.jpg' || ext === '.jpeg' || ext === '.png' || ext === '.webp') {
    previewDoc.value = doc
    return
  }

  // Jika bukan gambar (misal PDF), tetap buka di tab baru pakai URL presigned
  try {
    const res = await api.get(`/files/${doc.id}/download`)
    const url = res.data?.data?.download_url
    if (url) {
      window.open(url, '_blank') // Buka di tab baru untuk PDF
    }
  } catch (err) {
    toast.error('Gagal membuka dokumen')
  }
}

/**
 * handleDownloadDoc — Mengunduh file dokumen ke komputer pengguna.
 * Sekarang backend sudah menambahkan Header Content-Disposition: attachment, 
 * jadi link ini dipastikan akan mendownload file, bukan membukanya di browser.
 * @param {string} category - Kategori dokumen yang ingin diunduh
 */
const handleDownloadDoc = async (category) => {
  const doc = uploadedDocs.value[category]
  if (!doc) return
  
  const toastId = toast.info('Menyiapkan unduhan... 0%', 'Mengunduh', 10000)
  let fakeProgress = 0
  const progressInterval = setInterval(() => {
    fakeProgress += Math.floor(Math.random() * 20) + 10
    if (fakeProgress > 90) fakeProgress = 90
    toast.update(toastId, `Menyiapkan unduhan... ${fakeProgress}%`)
  }, 300)

  try {
    // Minta URL presigned dari backend (sudah diset force download)
    const res = await api.get(`/files/${doc.id}/download`)
    const url = res.data?.data?.download_url
    if (url) {
      clearInterval(progressInterval)
      toast.update(toastId, `Menghubungkan ke server... 100%`)
      
      // Gunakan iframe tersembunyi agar tidak membuka tab baru sama sekali
      let iframe = document.getElementById('download-iframe')
      if (!iframe) {
        iframe = document.createElement('iframe')
        iframe.id = 'download-iframe'
        iframe.style.display = 'none'
        document.body.appendChild(iframe)
      }
      iframe.src = url
      
      setTimeout(() => toast.remove(toastId), 1500)
    }
  } catch (err) {
    clearInterval(progressInterval)
    toast.remove(toastId)
    toast.error('Gagal mengunduh dokumen')
  }
}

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
  
  if (tab === 'kepegawaian') {
    if (form.position_id) form.position_id = Number(form.position_id)
    if (form.department_id) form.department_id = Number(form.department_id)
    if (form.job_site_id) form.job_site_id = Number(form.job_site_id)
  }
  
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
  if (d.getFullYear() <= 1900 || d.getFullYear() > 2050) return '-' // Zero date from Go or PKWTT fallback / Excel Epoch 1900
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des']
  return `${d.getDate().toString().padStart(2, '0')} ${months[d.getMonth()]} ${d.getFullYear()}`
}

const isPermanent = (dateString) => {
  if (!dateString) return true
  const d = new Date(dateString)
  return d.getFullYear() <= 1900 || d.getFullYear() > 2050
}

// --- Fitur Manajemen Kontrak ---
const showContractModal = ref(false)
const isEditingContract = ref(false)
const saving = ref(false)
const contractForm = ref({ id: null, contract_type_id: 1, decree_number: '', start_date: '', end_date: '' })

// Opsi untuk BaseSelect berdasarkan data yang difetch
const contractTypeOptions = computed(() => {
  return contractTypes.value.map(ct => ({
    value: ct.id,
    label: ct.name
  }))
})

// Hitung reaktif apakah tipe kontrak yang dipilih adalah Permanen/PKWTT
const isContractTypePermanent = computed(() => {
  const ct = contractTypes.value.find(c => c.id === contractForm.value.contract_type_id)
  if (!ct) return false
  return ct.name.toLowerCase().includes('pkwtt') || ct.name.toLowerCase().includes('permanen')
})

const openAddContractModal = () => {
  isEditingContract.value = false
  contractForm.value = {
    id: null,
    contract_type_id: contractTypes.value.length > 0 ? contractTypes.value[0].id : 1,
    decree_number: '',
    start_date: '',
    end_date: ''
  }
  showContractModal.value = true
}

const openEditContractModal = (c) => {
  isEditingContract.value = true
  contractForm.value = {
    id: c.id,
    contract_type_id: c.contract_type_id || 1,
    decree_number: c.decree_number || '',
    start_date: c.start_date ? c.start_date.split('T')[0] : '',
    end_date: c.end_date && !isPermanent(c.end_date) ? c.end_date.split('T')[0] : ''
  }
  showContractModal.value = true
}

const saveContract = async () => {
  if (!isContractTypePermanent.value && (!contractForm.value.end_date || contractForm.value.end_date < contractForm.value.start_date)) {
    toast.error('Tanggal Selesai harus diisi dan valid untuk kontrak Non-Permanen')
    return
  }
  
  saving.value = true
  try {
    if (isEditingContract.value) {
      await api.put(`/employees/contracts/${contractForm.value.id}`, contractForm.value)
      toast.success('Kontrak berhasil diperbarui')
    } else {
      await api.post(`/employees/${props.employee.id}/contracts`, contractForm.value)
      toast.success('Kontrak berhasil ditambahkan')
    }
    showContractModal.value = false
    emit('refresh')
  } catch (err) {
    const msg = err.response?.data?.error || 'Gagal menyimpan kontrak'
    toast.error(msg)
  } finally {
    saving.value = false
  }
}

const confirmDeleteContract = async (id) => {
  if (!confirm('Apakah Anda yakin ingin menghapus data riwayat kontrak ini?')) return
  try {
    await api.delete(`/employees/contracts/${id}`)
    toast.success('Kontrak berhasil dihapus')
    emit('refresh')
  } catch (err) {
    toast.error('Gagal menghapus kontrak')
  }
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
