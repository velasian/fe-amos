<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div class="flex flex-col gap-1">
        <h1 class="text-2xl font-bold text-slate-900">Pengguna & Akses</h1>
        <p class="text-slate-500 text-sm">Kelola seluruh pengguna sistem (pegawai maupun admin) beserta hak akses mereka.</p>
      </div>
    </div>

    <!-- Table Container -->
    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col relative z-10 min-h-[500px]">
      
      <!-- Toolbar -->
      <div class="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
        <!-- Search Input -->
        <div class="relative w-full sm:w-80 group shrink-0">
          <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <PhMagnifyingGlass class="text-slate-400 group-focus-within:text-teal-500 transition-colors" :size="18" />
          </div>
          <input 
            type="text" 
            v-model="searchQuery"
            placeholder="Ketik untuk mencari nama pengguna..." 
            class="w-full pl-10 pr-4 py-2.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all placeholder:text-slate-400"
            @input="handleSearch"
          >
        </div>

        <!-- Action Button -->
        <div class="flex flex-wrap items-center gap-2.5 w-full sm:w-auto justify-end">
          <button @click="openModal()" class="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white text-sm font-bold rounded-xl transition-all shadow-md shadow-teal-500/20 hover:shadow-lg hover:shadow-teal-500/30 hover:-translate-y-0.5">
            <PhPlus :size="18" weight="bold" />
            Tambah Sistem User
          </button>
        </div>
      </div>

      <!-- Table Content -->
      <div class="overflow-x-auto flex-1">
        <table class="w-full text-left text-sm whitespace-nowrap">
          <thead class="bg-slate-50/80 text-slate-500 font-semibold text-xs uppercase tracking-wider border-b border-slate-100">
            <tr>
              <th class="px-5 py-4 w-16 text-center">No</th>
              <th class="px-5 py-4">Pengguna</th>
              <th class="px-5 py-4">Kontak</th>
              <th class="px-5 py-4">Hak Akses</th>
              <th class="px-5 py-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-if="isLoading" class="animate-pulse">
              <td colspan="5" class="px-6 py-12 text-center text-slate-400">
                <div class="flex flex-col items-center justify-center gap-3">
                  <div class="w-8 h-8 border-4 border-blue-100 border-t-blue-500 rounded-full animate-spin"></div>
                  <span class="font-medium">Memuat data pengguna...</span>
                </div>
              </td>
            </tr>
            <tr v-else-if="paginatedUsers.length === 0">
              <td colspan="5" class="px-6 py-16 text-center text-slate-500">
                <div class="flex flex-col items-center justify-center gap-3">
                  <div class="p-5 bg-slate-50 rounded-full">
                    <PhUsers :size="40" class="text-slate-300" weight="duotone" />
                  </div>
                  <h3 class="text-base font-semibold text-slate-700">Tidak ada data pengguna</h3>
                  <p class="text-sm">Silakan ubah pencarian atau tambahkan data baru.</p>
                </div>
              </td>
            </tr>
            <tr v-else v-for="(user, idx) in paginatedUsers" :key="user.id" class="hover:bg-teal-50/30 transition-colors group">
              <td class="px-5 py-4 text-center font-medium text-slate-400">{{ (currentPage - 1) * itemsPerPage + idx + 1 }}</td>
              <td class="px-5 py-4">
                <div class="flex items-center gap-3.5">
                  <div 
                    class="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm uppercase shadow-sm text-white" 
                    :class="user.nrp ? 'bg-gradient-to-tr from-teal-500 to-emerald-500' : 'bg-gradient-to-tr from-slate-700 to-slate-900'"
                  >
                    {{ user.name ? user.name.charAt(0) : 'U' }}
                  </div>
                  <div class="flex flex-col">
                    <span class="font-bold text-slate-800">{{ user.name || '-' }}</span>
                    <div class="flex mt-1">
                      <span v-if="user.nrp" class="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">NRP: {{ user.nrp }}</span>
                      <span v-else class="text-[10px] font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded border border-teal-100">SISTEM USER</span>
                    </div>
                  </div>
                </div>
              </td>
              <td class="px-5 py-4 text-slate-600">
                <div class="flex items-center gap-2">
                  <PhEnvelopeSimple :size="16" class="text-slate-400" />
                  <span class="text-sm font-medium">{{ user.email }}</span>
                </div>
              </td>
              <td class="px-5 py-4">
                <span class="px-2.5 py-1 text-[10px] font-bold rounded-lg uppercase tracking-wider shadow-sm" :class="{
                  'bg-rose-100 text-rose-700 border border-rose-200': user.role === 'superadmin',
                  'bg-blue-100 text-blue-700 border border-blue-200': user.role === 'admin_hr',
                  'bg-emerald-100 text-emerald-700 border border-emerald-200': user.role === 'admin_klinik',
                  'bg-slate-100 text-slate-600 border border-slate-200': user.role === 'employee'
                }">
                  {{ user.role ? user.role.replace('_', ' ') : '-' }}
                </span>
              </td>
              <td class="px-5 py-4 text-right">
                <div class="flex items-center justify-end gap-1.5 opacity-100 transition-opacity">
                  <button v-if="!user.nrp" @click="openModal(user)" class="p-2 text-teal-600 hover:bg-teal-50 rounded-xl transition-colors tooltip-target" title="Edit Sistem User">
                    <PhPencilSimple :size="20" weight="duotone" />
                  </button>
                  <button v-else @click="openRoleModal(user)" class="p-2 text-teal-600 hover:bg-teal-50 rounded-xl transition-colors tooltip-target" title="Ubah Role Pegawai">
                    <PhShieldCheck :size="20" weight="duotone" />
                  </button>
                  <button v-if="!user.nrp" @click="confirmDelete(user)" class="p-2 text-rose-600 hover:bg-rose-50 rounded-xl transition-colors tooltip-target" title="Hapus">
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
        <div class="text-sm text-slate-500">
          Menampilkan <span class="font-semibold text-slate-700">{{ ((currentPage - 1) * itemsPerPage) + 1 }}</span> hingga 
          <span class="font-semibold text-slate-700">{{ Math.min(currentPage * itemsPerPage, filteredUsers.length) }}</span> 
          dari <span class="font-semibold text-slate-700">{{ filteredUsers.length }}</span> pengguna
        </div>
        
        <div class="flex gap-1.5 bg-slate-50 p-1 rounded-xl border border-slate-100">
          <button 
            @click="changePage(currentPage - 1)" 
            :disabled="currentPage === 1"
            class="px-2 py-1.5 rounded-lg hover:bg-white hover:shadow-sm text-slate-600 disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:shadow-none transition-all font-semibold text-sm"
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
            class="px-2 py-1.5 rounded-lg hover:bg-white hover:shadow-sm text-slate-600 disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:shadow-none transition-all font-semibold text-sm"
          >
            <PhCaretRight :size="16" weight="bold" />
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Form Tambah/Edit Sistem User -->
    <div v-if="isModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" @click.self="closeModal">
      <div class="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-fade-in-up">
        <div class="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 class="text-lg font-bold text-gray-900">{{ editingUser ? 'Edit Sistem User' : 'Tambah Pengguna Baru' }}</h3>
          <button @click="closeModal" class="text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-100 rounded-lg transition-colors">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <form @submit.prevent="submitForm" class="p-6 flex flex-col gap-5">
          <div>
            <label class="block text-sm font-bold text-slate-700 mb-1.5">Nama Pengguna</label>
            <input v-model="formData.name" type="text" required class="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-teal-500 focus:ring-4 focus:ring-teal-500/20 transition-all font-medium text-slate-700" placeholder="Misal: Klinik Sehat" />
          </div>
          <div>
            <label class="block text-sm font-bold text-slate-700 mb-1.5">Email</label>
            <input v-model="formData.email" type="email" required class="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-teal-500 focus:ring-4 focus:ring-teal-500/20 transition-all font-medium text-slate-700" placeholder="klinik@amos.com" />
          </div>
          <div v-if="!editingUser">
            <label class="block text-sm font-bold text-slate-700 mb-1.5">Password</label>
            <input v-model="formData.password" type="password" required minlength="6" class="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-teal-500 focus:ring-4 focus:ring-teal-500/20 transition-all font-medium text-slate-700" placeholder="Minimal 6 karakter" />
          </div>
          <div>
            <label class="block text-sm font-bold text-slate-700 mb-1.5">Hak Akses (Role)</label>
            <div class="relative">
              <select v-model="formData.role" required class="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-2.5 pr-10 text-sm focus:border-teal-500 focus:ring-4 focus:ring-teal-500/20 transition-all font-medium text-slate-700 appearance-none cursor-pointer">
                <option value="admin_klinik">Admin Klinik</option>
                <option value="admin_hr">Admin HR</option>
                <option value="superadmin">Superadmin</option>
              </select>
              <PhCaretDown class="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" :size="16" weight="bold" />
            </div>
          </div>
          <div class="mt-2 flex gap-3 justify-end pt-2 border-t border-slate-100">
            <button type="button" @click="closeModal" class="px-5 py-2.5 text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors">Batal</button>
            <button type="submit" :disabled="isSubmitting" class="px-5 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 rounded-xl transition-all shadow-md shadow-teal-500/20 flex items-center gap-2">
              <div v-if="isSubmitting" class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Simpan Data
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Modal Form Edit Role Pegawai -->
    <div v-if="isRoleModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" @click.self="closeRoleModal">
      <div class="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden animate-fade-in-up">
        <div class="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 class="text-lg font-bold text-gray-900">Ubah Role Pegawai</h3>
          <button @click="closeRoleModal" class="text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-100 rounded-lg transition-colors">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <form @submit.prevent="submitRoleForm" class="p-6 flex flex-col gap-5">
          <div class="p-4 bg-teal-50 border border-teal-100 text-teal-800 rounded-xl text-sm leading-relaxed">
            Anda sedang mengubah hak akses untuk <strong>{{ editingUser?.name }}</strong> ({{ editingUser?.email }}).
          </div>
          <div>
            <label class="block text-sm font-bold text-slate-700 mb-1.5">Pilih Role Baru</label>
            <div class="relative">
              <select v-model="formData.role" required class="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-2.5 pr-10 text-sm focus:border-teal-500 focus:ring-4 focus:ring-teal-500/20 transition-all font-medium text-slate-700 appearance-none cursor-pointer">
                <option value="employee">Employee</option>
                <option value="admin_hr">Admin HR</option>
                <option value="superadmin">Superadmin</option>
              </select>
              <PhCaretDown class="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" :size="16" weight="bold" />
            </div>
          </div>
          <div class="mt-2 flex gap-3 justify-end pt-2 border-t border-slate-100">
            <button type="button" @click="closeRoleModal" class="px-5 py-2.5 text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors">Batal</button>
            <button type="submit" :disabled="isSubmitting" class="px-5 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 rounded-xl transition-all shadow-md shadow-teal-500/20 flex items-center gap-2">
              <div v-if="isSubmitting" class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Update Role
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive, computed } from 'vue'
import api from '../../api/axios'
import { useToastStore } from '../../stores/toast'
import { useRbacStore } from '../../stores/rbac'
import {
  PhMagnifyingGlass,
  PhPlus,
  PhUsers,
  PhPencilSimple,
  PhTrash,
  PhShieldCheck,
  PhEnvelopeSimple,
  PhCaretLeft,
  PhCaretRight,
  PhCaretDown
} from '@phosphor-icons/vue'

const toast = useToastStore()
const rbacStore = useRbacStore()

const isSubmitting = ref(false)
const searchQuery = ref('')

const isModalOpen = ref(false)
const isRoleModalOpen = ref(false)
const editingUser = ref(null)

const currentPage = ref(1)
const itemsPerPage = 10

// Map store states
const users = computed(() => rbacStore.users)
const isLoading = computed(() => rbacStore.loading)

// Computed properties for filtering and pagination
const filteredUsers = computed(() => {
  let result = [...users.value]
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(u => 
      (u.name && u.name.toLowerCase().includes(query)) || 
      (u.email && u.email.toLowerCase().includes(query)) ||
      (u.nrp && u.nrp.toLowerCase().includes(query))
    )
  }
  return result.sort((a, b) => b.id - a.id)
})

const totalPages = computed(() => Math.ceil(filteredUsers.value.length / itemsPerPage) || 1)

const paginatedUsers = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredUsers.value.slice(start, end)
})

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

const formData = reactive({
  name: '',
  email: '',
  password: '',
  role: 'admin_klinik'
})

const fetchUsers = async (force = false) => {
  await rbacStore.fetchUsers(force)
}

const handleSearch = () => {
  currentPage.value = 1
}

const changePage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}

const openModal = (user = null) => {
  editingUser.value = user
  if (user) {
    formData.name = user.name
    formData.email = user.email
    formData.role = user.role
    formData.password = '' 
  } else {
    formData.name = ''
    formData.email = ''
    formData.role = 'admin_klinik'
    formData.password = ''
  }
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
}

const openRoleModal = (user) => {
  editingUser.value = user
  formData.role = user.role
  isRoleModalOpen.value = true
}

const closeRoleModal = () => {
  isRoleModalOpen.value = false
}

const submitRoleForm = async () => {
  isSubmitting.value = true
  try {
    await api.put(`/auth/users/${editingUser.value.id}/role`, {
      role: formData.role
    })
    toast.showToast('Role pegawai berhasil diperbarui', 'success')
    closeRoleModal()
    await fetchUsers(true) // Force fetch to get fresh data immediately
  } catch (error) {
    toast.showToast(error.response?.data?.message || 'Gagal mengubah role', 'error')
  } finally {
    isSubmitting.value = false
  }
}

const submitForm = async () => {
  isSubmitting.value = true
  try {
    if (editingUser.value) {
      await api.put(`/auth/users/${editingUser.value.id}`, {
        name: formData.name,
        email: formData.email,
        role: formData.role
      })
      toast.showToast('Data pengguna berhasil diperbarui', 'success')
    } else {
      await api.post('/auth/users', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role
      })
      toast.showToast('Pengguna baru berhasil ditambahkan', 'success')
    }
    closeModal()
    await fetchUsers(true) // Force fetch to get fresh data immediately
  } catch (error) {
    toast.showToast(error.response?.data?.message || 'Gagal menyimpan data', 'error')
  } finally {
    isSubmitting.value = false
  }
}

const confirmDelete = async (user) => {
  if (confirm(`Apakah Anda yakin ingin menghapus pengguna ${user.name || user.email}?`)) {
    try {
      await api.delete(`/auth/users/${user.id}`)
      toast.showToast('Pengguna berhasil dihapus', 'success')
      fetchUsers(true) // Force fetch to get fresh data immediately
    } catch (error) {
      toast.showToast(error.response?.data?.message || 'Gagal menghapus pengguna', 'error')
    }
  }
}

onMounted(() => {
  fetchUsers()
})
</script>
