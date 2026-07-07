import { defineStore } from 'pinia'
import api from '../api/axios'

export const useRbacStore = defineStore('rbac', {
  state: () => ({
    users: [],
    loading: false,
    error: null,
    isFetched: false
  }),
  actions: {
    async fetchUsers(force = false) {
      if (this.isFetched && !force) {
        // Fetch di background secara senyap jika sudah pernah fetch
        this.fetchUsersSilently()
        return
      }
      
      this.loading = true
      this.error = null
      try {
        const response = await api.get('/auth/users')
        this.users = response.data.data
        this.isFetched = true
      } catch (err) {
        this.error = err.response?.data?.message || 'Gagal memuat data pengguna'
      } finally {
        this.loading = false
      }
    },
    
    async fetchUsersSilently() {
      try {
        const response = await api.get('/auth/users')
        this.users = response.data.data
      } catch (err) {
        console.error('Background fetch failed:', err)
      }
    }
  }
})
