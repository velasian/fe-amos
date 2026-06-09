<template>
  <div class="space-y-6 font-sans w-full max-w-full min-w-0">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-4">
        <button
          @click="goBack"
          class="p-2 hover:bg-gray-100 rounded-xl transition-colors"
        >
          <PhArrowLeft class="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 class="text-xl font-bold text-gray-800">
            Review Data Import (Staging)
          </h1>
          <p class="text-sm text-gray-500">
            Klik dropdown untuk mengubah data master yang tidak ditemukan.
          </p>
        </div>
      </div>
    </div>

    <!-- Stats Cards -->
    <div v-if="loading" class="text-center py-10">
      <div
        class="w-8 h-8 mx-auto border-2 border-purple-500 border-t-transparent rounded-full animate-spin"
      ></div>
      <p class="mt-2 text-sm text-gray-500">Memuat data staging...</p>
    </div>

    <div v-else class="space-y-6">
      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div class="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
          <div class="flex items-center gap-3">
            <div class="p-2 bg-gray-100 rounded-lg">
              <PhUsers class="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <p class="text-2xl font-bold text-gray-800">{{ stats.total }}</p>
              <p class="text-xs text-gray-500">Total Data</p>
            </div>
          </div>
        </div>
        <div
          class="bg-white rounded-xl p-4 border border-emerald-200 shadow-sm"
        >
          <div class="flex items-center gap-3">
            <div class="p-2 bg-emerald-100 rounded-lg">
              <PhCheckCircle class="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p class="text-2xl font-bold text-emerald-600">
                {{ stats.valid }}
              </p>
              <p class="text-xs text-gray-500">Valid</p>
            </div>
          </div>
        </div>
        <div class="bg-white rounded-xl p-4 border border-red-200 shadow-sm">
          <div class="flex items-center gap-3">
            <div class="p-2 bg-red-100 rounded-lg">
              <PhXCircle class="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p class="text-2xl font-bold text-red-600">{{ stats.error }}</p>
              <p class="text-xs text-gray-500">Error</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Data Table -->
      <div
        class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden w-full max-w-full min-w-0 relative"
      >
        <div
          class="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50"
        >
          <div class="flex items-center gap-3">
            <div
              class="bg-white p-2 rounded-lg shadow-sm border border-gray-100"
            >
              <PhTable class="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h2 class="text-base font-bold text-gray-800">Detail Pegawai</h2>
              <p class="text-xs text-gray-400">Klik dropdown untuk mengubah nilai</p>
            </div>
          </div>
          <div class="flex gap-2">
            <label class="flex items-center gap-2 text-xs text-gray-600">
              <input
                type="checkbox"
                v-model="showOnlyError"
                class="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
              />
              Tampilkan Error Saja
            </label>
          </div>
        </div>

        <div class="overflow-x-auto max-h-[calc(100vh-300px)] min-h-[400px]">
          <table class="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr
                class="bg-gray-50/50 border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500 font-semibold sticky top-0 z-20"
              >
                <th class="px-4 py-3 bg-gray-50 sticky left-0 z-30 border-r border-gray-100">No</th>
                <th class="px-4 py-3 bg-gray-50 sticky left-[52px] z-30 border-r border-gray-100 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">Status</th>
                <th class="px-4 py-3 bg-gray-50">NRP</th>
                <th class="px-4 py-3 bg-gray-50">Nama</th>
                <th class="px-4 py-3 bg-gray-50">Email</th>
                <th class="px-4 py-3 bg-gray-50">Password</th>
                <th class="px-4 py-3 bg-gray-50">Jabatan</th>
                <th class="px-4 py-3 bg-gray-50">JobSite</th>
                <th class="px-4 py-3 bg-gray-50">Tempat Lahir</th>
                <th class="px-4 py-3 bg-gray-50">Tgl Lahir</th>
                <th class="px-4 py-3 bg-gray-50">JK</th>
                <th class="px-4 py-3 bg-gray-50">Agama</th>
                <th class="px-4 py-3 bg-gray-50">Status Nikah</th>
                <th class="px-4 py-3 bg-gray-50">Gol Darah</th>
                <th class="px-4 py-3 bg-gray-50">NIK</th>
                <th class="px-4 py-3 bg-gray-50">Alamat KTP</th>
                <th class="px-4 py-3 bg-gray-50">Alamat Domisili</th>
                <th class="px-4 py-3 bg-gray-50">No HP</th>
                <th class="px-4 py-3 bg-gray-50">No HP Keluarga</th>
                <th class="px-4 py-3 bg-gray-50">Nama Kontak Darurat</th>
                <th class="px-4 py-3 bg-gray-50">Hubungan</th>
                <th class="px-4 py-3 bg-gray-50">Nama Ibu</th>
                <th class="px-4 py-3 bg-gray-50">BPJS Kes</th>
                <th class="px-4 py-3 bg-gray-50">BPJS TK</th>
                <th class="px-4 py-3 bg-gray-50">NPWP</th>
                <th class="px-4 py-3 bg-gray-50">Bank</th>
                <th class="px-4 py-3 bg-gray-50">No Rek</th>
                <th class="px-4 py-3 bg-gray-50">Nama Rek</th>
                <th class="px-4 py-3 bg-gray-50">Ukuran Baju</th>
                <th class="px-4 py-3 bg-gray-50">Ukuran Sepatu</th>
                <th class="px-4 py-3 bg-gray-50">Ukuran Celana</th>
                <th class="px-4 py-3 bg-gray-50">Tipe Kontrak</th>
                <th class="px-4 py-3 bg-gray-50">No SK</th>
                <th class="px-4 py-3 bg-gray-50">Tgl Mulai</th>
                <th class="px-4 py-3 bg-gray-50">Tgl Selesai</th>
                <th class="px-4 py-3 bg-gray-50">Message</th>
                <th class="px-4 py-3 bg-gray-50 sticky right-0 z-30 border-l border-gray-100 shadow-[-2px_0_5px_-2px_rgba(0,0,0,0.1)] text-center">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50">
              <tr
                v-for="(item, index) in filteredData"
                :key="item.id"
                class="hover:bg-gray-50/50 transition-colors group"
              >
                <!-- No -->
                <td class="px-4 py-3 text-xs text-gray-500 font-medium text-center sticky left-0 bg-white group-hover:bg-gray-50 z-10 border-r border-gray-100">
                  {{ index + 1 }}
                </td>

                <!-- Status -->
                <td class="px-4 py-3 text-center sticky left-[52px] bg-white group-hover:bg-gray-50 z-10 border-r border-gray-100 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                  <span
                    v-if="item.status === 'VALID'"
                    class="px-2 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700"
                    >NEW</span
                  >
                  <span
                    v-else-if="item.status === 'UPDATE'"
                    class="px-2 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700"
                    >UPD</span
                  >
                  <span
                    v-else
                    class="px-2 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700"
                    >ERR</span
                  >
                </td>

                <td class="px-2 py-1">
                  <input v-model="item.nrp" @blur="updateStagingField(item.id, 'nrp', item.nrp)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 font-mono min-w-[80px]" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.nama" @blur="updateStagingField(item.id, 'nama', item.nama)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 font-semibold min-w-[150px]" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.email" @blur="updateStagingField(item.id, 'email', item.email)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[150px]" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.password" @blur="updateStagingField(item.id, 'password', item.password)" type="password"
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[80px]" placeholder="••••••" />
                </td>
                
                <!-- Jabatan Dropdown (Master Data) -->
                <td class="px-2 py-1">
                  <select 
                    v-model="item.jabatan_raw"
                    @change="updateStagingField(item.id, 'jabatan_raw', item.jabatan_raw)"
                    class="text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[140px]"
                    :class="!item.jabatan_raw ? 'border-amber-300 bg-amber-50' : ''"
                  >
                    <option value="">-- Pilih --</option>
                    <option v-for="p in positions" :key="p.id" :value="p.name">{{ p.name }}</option>
                  </select>
                </td>
                
                <!-- JobSite Dropdown (Master Data) -->
                <td class="px-2 py-1">
                  <select 
                    v-model="item.jobsite_raw"
                    @change="updateStagingField(item.id, 'job_site_raw', item.jobsite_raw)"
                    class="text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[130px]"
                    :class="!item.jobsite_raw ? 'border-amber-300 bg-amber-50' : ''"
                  >
                    <option value="">-- Pilih --</option>
                    <option v-for="j in jobsites" :key="j.id" :value="j.name">{{ j.name }}</option>
                  </select>
                </td>
                
                <!-- Personal Data (Editable) -->
                <td class="px-2 py-1">
                  <input v-model="item.tempat_lahir" @blur="updateStagingField(item.id, 'tempat_lahir', item.tempat_lahir)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[100px]" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.tanggal_lahir" @blur="updateStagingField(item.id, 'tanggal_lahir', item.tanggal_lahir)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[100px]" placeholder="YYYY-MM-DD" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.jenis_kelamin" @blur="updateStagingField(item.id, 'jenis_kelamin', item.jenis_kelamin)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[40px] text-center" placeholder="L/P" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.agama" @blur="updateStagingField(item.id, 'agama', item.agama)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[80px]" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.status_pernikahan" @blur="updateStagingField(item.id, 'status_pernikahan', item.status_pernikahan)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[80px]" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.golongan_darah" @blur="updateStagingField(item.id, 'golongan_darah', item.golongan_darah)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[40px] text-center" />
                </td>
                
                <!-- Identity (Editable) -->
                <td class="px-2 py-1">
                  <input v-model="item.nik" @blur="updateStagingField(item.id, 'nik', item.nik)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 font-mono min-w-[140px]" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.alamat_ktp" @blur="updateStagingField(item.id, 'alamat_ktp', item.alamat_ktp)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[200px]" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.alamat_domisili" @blur="updateStagingField(item.id, 'alamat_domisili', item.alamat_domisili)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[200px]" />
                </td>
                
                <!-- Contact (Editable) -->
                <td class="px-2 py-1">
                  <input v-model="item.no_hp" @blur="updateStagingField(item.id, 'no_hp', item.no_hp)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[110px]" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.no_hp_keluarga" @blur="updateStagingField(item.id, 'no_hp_keluarga', item.no_hp_keluarga)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[110px]" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.nama_keluarga" @blur="updateStagingField(item.id, 'nama_keluarga', item.nama_keluarga)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[120px]" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.hubungan_keluarga" @blur="updateStagingField(item.id, 'hubungan_keluarga', item.hubungan_keluarga)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[80px]" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.nama_ibu_kandung" @blur="updateStagingField(item.id, 'nama_ibu_kandung', item.nama_ibu_kandung)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[120px]" />
                </td>
                
                <!-- BPJS & Finance (Editable) -->
                <td class="px-2 py-1">
                  <input v-model="item.no_bpjs_kesehatan" @blur="updateStagingField(item.id, 'no_bpjs_kesehatan', item.no_bpjs_kesehatan)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 font-mono min-w-[120px]" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.no_bpjs_ketenagakerjaan" @blur="updateStagingField(item.id, 'no_bpjs_ketenagakerjaan', item.no_bpjs_ketenagakerjaan)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 font-mono min-w-[120px]" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.no_npwp" @blur="updateStagingField(item.id, 'no_npwp', item.no_npwp)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 font-mono min-w-[140px]" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.nama_bank" @blur="updateStagingField(item.id, 'nama_bank', item.nama_bank)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[80px]" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.no_rekening" @blur="updateStagingField(item.id, 'no_rekening', item.no_rekening)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 font-mono min-w-[120px]" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.pemilik_rekening" @blur="updateStagingField(item.id, 'pemilik_rekening', item.pemilik_rekening)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[120px]" />
                </td>
                
                <!-- Assets (Editable) -->
                <td class="px-2 py-1">
                  <input v-model="item.ukuran_baju" @blur="updateStagingField(item.id, 'ukuran_baju', item.ukuran_baju)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[50px] text-center" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.ukuran_sepatu" @blur="updateStagingField(item.id, 'ukuran_sepatu', item.ukuran_sepatu)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[50px] text-center" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.ukuran_celana" @blur="updateStagingField(item.id, 'ukuran_celana', item.ukuran_celana)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[50px] text-center" />
                </td>
                
                <!-- Tipe Kontrak Dropdown (Master Data) -->
                <td class="px-2 py-1">
                  <select 
                    v-model="item.tipe_kontrak_raw"
                    @change="updateStagingField(item.id, 'tipe_kontrak_raw', item.tipe_kontrak_raw)"
                    class="text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[120px]"
                    :class="!item.tipe_kontrak_raw ? 'border-amber-300 bg-amber-50' : ''"
                  >
                    <option value="">-- Pilih --</option>
                    <option v-for="c in contractTypes" :key="c.id" :value="c.name">{{ c.name }}</option>
                  </select>
                </td>
                
                <!-- Contract Data (Editable) -->
                <td class="px-2 py-1">
                  <input v-model="item.no_sk" @blur="updateStagingField(item.id, 'no_sk', item.no_sk)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[120px]" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.tanggal_mulai_kontrak" @blur="updateStagingField(item.id, 'tanggal_mulai_kontrak', item.tanggal_mulai_kontrak)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[100px]" placeholder="YYYY-MM-DD" />
                </td>
                <td class="px-2 py-1">
                  <input v-model="item.tanggal_selesai_kontrak" @blur="updateStagingField(item.id, 'tanggal_selesai_kontrak', item.tanggal_selesai_kontrak)" 
                    class="w-full text-xs py-1 px-2 rounded border border-gray-200 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 min-w-[100px]" placeholder="YYYY-MM-DD" />
                </td>

                <td
                  class="px-4 py-3 text-xs text-red-500 max-w-xs truncate"
                  :title="item.error_message"
                >
                  {{ item.error_message }}
                </td>
                
                <!-- Aksi -->
                <td class="px-4 py-3 text-center sticky right-0 bg-white group-hover:bg-gray-50 z-10 border-l border-gray-100 shadow-[-2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                  <button 
                    @click="deleteRow(item.id)" 
                    class="px-3 py-1 bg-red-50 text-red-600 rounded hover:bg-red-100 font-medium transition-colors" 
                    title="Keluarkan dari daftar"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Footer -->
        <div
          class="p-4 border-t border-gray-100 bg-gray-50/50 flex justify-between items-center"
        >
          <p class="text-xs text-gray-500">
            Batch ID: <span class="font-mono">{{ batchID }}</span>
          </p>
          <div class="flex gap-3">
            <button
              @click="goBack"
              class="px-4 py-2.5 rounded-xl text-gray-600 hover:bg-gray-100 font-bold text-sm transition-colors"
            >
              Batal
            </button>
            <button
              @click="submitImport"
              :disabled="stats.valid === 0 || isSubmitting"
              class="px-6 py-2.5 bg-purple-600 text-white rounded-xl text-sm font-bold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md transition-all flex items-center gap-2"
            >
              <span
                v-if="isSubmitting"
                class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"
              ></span>
              <span>{{
                isSubmitting
                  ? "Memproses..."
                  : `Simpan ${stats.total} Data`
              }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import {
  PhArrowLeft,
  PhUsers,
  PhCheckCircle,
  PhXCircle,
  PhTable,
} from "@phosphor-icons/vue";
import api from "../../api/axios";
import { useToastStore } from "../../stores/toast";

const router = useRouter();
const toast = useToastStore();

const batchID = ref("");
const stagingData = ref([]);
const loading = ref(true);
const isSubmitting = ref(false);
const showOnlyError = ref(false);

// Master data for dropdowns
const positions = ref([]);
const jobsites = ref([]);
const contractTypes = ref([]);

const stats = computed(() => {
  const total = stagingData.value.length;
  const valid = stagingData.value.filter((i) => i.status === "VALID" || i.status === "UPDATE").length;
  const update = stagingData.value.filter((i) => i.status === "UPDATE").length;
  const error = stagingData.value.filter((i) => i.status !== "VALID" && i.status !== "UPDATE").length;
  return { total, valid, update, error };
});

const filteredData = computed(() => {
  if (showOnlyError.value) {
    return stagingData.value.filter((i) => i.status !== "VALID" && i.status !== "UPDATE");
  }
  return stagingData.value;
});

onMounted(async () => {
  batchID.value = sessionStorage.getItem("import_batch_id");
  if (!batchID.value) {
    toast.error("Batch ID tidak ditemukan");
    router.push("/pegawai");
    return;
  }
  await Promise.all([fetchData(), fetchMasterData()]);
  normalizeStagingData();
});

const normalizeStagingData = () => {
  stagingData.value.forEach(item => {
    // Normalisasi Jabatan
    if (item.jabatan_raw) {
      const match = positions.value.find(p => p.name.toLowerCase() === item.jabatan_raw.toLowerCase());
      if (match) item.jabatan_raw = match.name;
    }
    // Normalisasi Jobsite
    if (item.jobsite_raw) {
      const match = jobsites.value.find(j => j.name.toLowerCase() === item.jobsite_raw.toLowerCase());
      if (match) item.jobsite_raw = match.name;
    }
    // Normalisasi Tipe Kontrak
    if (item.tipe_kontrak_raw) {
      const match = contractTypes.value.find(c => c.name.toLowerCase() === item.tipe_kontrak_raw.toLowerCase());
      if (match) item.tipe_kontrak_raw = match.name;
    }
  });
};

const fetchData = async () => {
  loading.value = true;
  try {
    const res = await api.get(`/import/staging/${batchID.value}`);
    stagingData.value = res.data.data || [];
  } catch (err) {
    console.error(err);
    toast.error("Gagal mengambil data staging");
  } finally {
    loading.value = false;
  }
};

const fetchMasterData = async () => {
  try {
    const [posRes, jsRes, ctRes] = await Promise.all([
      api.get("/masters/positions"),
      api.get("/masters/job-sites"),
      api.get("/masters/contract-types"),
    ]);
    positions.value = posRes.data.data || [];
    jobsites.value = jsRes.data.data || [];
    contractTypes.value = ctRes.data.data || [];
  } catch (err) {
    console.error("Failed to fetch master data:", err);
  }
};

const updateStagingField = async (id, field, value) => {
  try {
    await api.patch(`/import/staging/${id}`, { [field]: value });
    if (field === 'tipe_kontrak_raw') {
      const item = stagingData.value.find(i => i.id === id);
      if (item) {
        item.status_karyawan = value;
      }
    }
  } catch (err) {
    console.error("Failed to update staging:", err);
    toast.error("Gagal menyimpan perubahan");
  }
};

const deleteRow = async (id) => {
  if (!confirm("Yakin ingin membuang data ini dari daftar simpan?")) return;
  try {
    await api.delete(`/import/staging/${id}`);
    stagingData.value = stagingData.value.filter(i => i.id !== id);
    toast.success("Data dihapus dari staging");
  } catch (err) {
    console.error("Failed to delete row:", err);
    toast.error("Gagal menghapus data");
  }
};

const goBack = () => {
  sessionStorage.removeItem("import_batch_id");
  router.push("/pegawai");
};

const submitImport = async () => {
  isSubmitting.value = true;
  try {
    const res = await api.post("/import/commit", { batch_id: batchID.value });
    toast.success(`Berhasil menyimpan ${res.data.data.success} data pegawai!`);
    if (res.data.data.failed > 0) {
      toast.error(`Gagal menyimpan ${res.data.data.failed} data. Silakan cek kembali.`);
    }
    
    setTimeout(() => {
      sessionStorage.removeItem("import_batch_id");
      router.push("/pegawai");
    }, 1500);
  } catch (err) {
    console.error(err);
    toast.error(err.response?.data?.message || "Gagal menyimpan data pegawai");
  } finally {
    isSubmitting.value = false;
  }
};
</script>
