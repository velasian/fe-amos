import { defineStore } from 'pinia'
import api from '../api/axios'

export const useMasterStore = defineStore('master', {
  state: () => ({
    // Data lists
    departments: [],
    positions: [],
    jobSites: [],
    contractTypes: [],
    
    // Status state
    loading: false,
    error: null,
  }),

  actions: {
    /**
     * Helper action to get the correct API endpoint and state key based on type
     */
    _getEndpointAndKey(type) {
      switch (type) {
        case 'department': return { endpoint: '/masters/departments', key: 'departments' }
        case 'position': return { endpoint: '/masters/positions', key: 'positions' }
        case 'job_site': return { endpoint: '/masters/job-sites', key: 'jobSites' }
        case 'contract_type': return { endpoint: '/masters/contract-types', key: 'contractTypes' }
        default: throw new Error(`Unknown master data type: ${type}`)
      }
    },

    // -------------------------------------------------------------
    // Generic CRUD Actions
    // -------------------------------------------------------------

    /**
     * Fetch data from the API
     * @param {String} type - 'department' | 'position' | 'job_site' | 'contract_type'
     */
    async fetchData(type) {
      this.loading = true
      this.error = null
      const { endpoint, key } = this._getEndpointAndKey(type)
      try {
        const response = await api.get(endpoint)
        this[key] = response.data.data || []
      } catch (err) {
        this.error = err.response?.data?.error || `Gagal memuat data ${type}`
        console.error(`Error fetching ${type}:`, err)
      } finally {
        this.loading = false
      }
    },

    /**
     * Create new master data
     * @param {String} type - 'department' | 'position' | 'job_site' | 'contract_type'
     * @param {Object} payload - { name: '', description: '' }
     */
    async createData(type, payload) {
      this.loading = true
      this.error = null
      const { endpoint, key } = this._getEndpointAndKey(type)
      try {
        const response = await api.post(endpoint, payload)
        // Tambahkan langsung ke state agar reaktif tanpa fetch ulang
        this[key].push(response.data.data)
        return response.data.data
      } catch (err) {
        this.error = err.response?.data?.error || `Gagal menambahkan data ${type}`
        throw err
      } finally {
        this.loading = false
      }
    },

    /**
     * Update existing master data
     * @param {String} type - 'department' | 'position' | 'job_site' | 'contract_type'
     * @param {Number|String} id - ID of the item
     * @param {Object} payload - { name: '', description: '' }
     */
    async updateData(type, id, payload) {
      this.loading = true
      this.error = null
      const { endpoint, key } = this._getEndpointAndKey(type)
      try {
        const response = await api.put(`${endpoint}/${id}`, payload)
        const updatedItem = response.data.data
        
        // Update item di dalam array state
        const index = this[key].findIndex(item => item.id === id)
        if (index !== -1) {
          this[key][index] = updatedItem
        }
        return updatedItem
      } catch (err) {
        this.error = err.response?.data?.error || `Gagal memperbarui data ${type}`
        throw err
      } finally {
        this.loading = false
      }
    },

    /**
     * Delete master data
     * @param {String} type - 'department' | 'position' | 'job_site' | 'contract_type'
     * @param {Number|String} id - ID of the item
     */
    async deleteData(type, id) {
      this.loading = true
      this.error = null
      const { endpoint, key } = this._getEndpointAndKey(type)
      try {
        await api.delete(`${endpoint}/${id}`)
        // Hapus dari state
        this[key] = this[key].filter(item => item.id !== id)
      } catch (err) {
        this.error = err.response?.data?.error || `Gagal menghapus data ${type}`
        throw err
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch ALL master data simultaneously
     */
    async fetchAllMasterData() {
      await Promise.all([
        this.fetchData('department'),
        this.fetchData('position'),
        this.fetchData('job_site'),
        this.fetchData('contract_type')
      ])
    }
  }
})
