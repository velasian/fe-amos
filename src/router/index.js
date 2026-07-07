import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/auth/LoginView.vue'
import DashboardView from '../views/dashboard/DashboardView.vue'
import { useAuthStore } from '../stores/auth'

import DashboardLayout from '../layouts/DashboardLayout.vue'
import ComingSoonView from '../views/ComingSoonView.vue'

const routes = [
  {
    path: '/',
    component: DashboardLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'Ringkasan',
        component: DashboardView
      },
      {
        path: 'pegawai',
        name: 'Pegawai',
        component: () => import('../views/pegawai/PegawaiListView.vue')
      },
      {
        path: 'pegawai/import-draft',
        name: 'Pegawai Import Draft',
        component: () => import('../views/pegawai/PegawaiImportDraft.vue')
      },
      {
        path: 'kehadiran',
        name: 'Rekapitulasi Kehadiran',
        component: () => import('../views/attendance/AttendanceRecapView.vue')
      },
      {
        path: 'live-log',
        name: 'Log Kehadiran',
        component: () => import('../views/attendance/AttendanceLiveLog.vue')
      },
      {
        path: 'nfc',
        name: 'Sistem NFC',
        component: () => import('../views/nfc/NFCSystemView.vue')
      },
      {
        path: 'master',
        name: 'Data Master',
        component: () => import('../views/master/MasterDataView.vue')
      },
      {
        path: 'cuti',
        name: 'Cuti',
        component: () => import('../views/leave/LeaveRequestView.vue')
      },
      {
        path: 'mcu',
        name: 'MCU',
        component: () => import('../views/mcu/MCUView.vue')
      },

      {
        path: 'pengumuman',
        name: 'Pengumuman',
        component: () => import('../views/pengumuman/PengumumanView.vue')
      },
      {
        path: 'pengguna',
        name: 'Pengguna',
        component: () => import('../views/auth/HakAksesView.vue')
      },
      {
        path: 'rbac',
        name: 'Hak Akses',
        component: () => import('../views/auth/HakAksesView.vue')
      }
    ]
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginView,
    meta: { guestOnly: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from) => {
  const authStore = useAuthStore()
  const isAuthenticated = authStore.isAuthenticated

  if (to.meta.requiresAuth && !isAuthenticated) {
    return { name: 'Login' }
  } else if (to.meta.guestOnly && isAuthenticated) {
    return { name: 'Ringkasan' }
  }
  
  // Mengembalikan true (atau tidak mengembalikan apa-apa) mengizinkan navigasi dilanjutkan
  return true
})

export default router
