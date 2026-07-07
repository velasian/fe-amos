import { defineStore } from 'pinia'
import api from '../api/axios'

export const usePegawaiStore = defineStore('pegawai', {
  state: () => ({
    employees: [],
    selectedEmployee: null,
    totalData: 0,
    loading: false,
    error: null,
    
    // Master data
    positions: [],
    jobSites: [],
    departments: [],
    contractTypes: [],
  }),

  actions: {
    async fetchEmployees(params = { page: 1, limit: 10, search: '' }) {
      this.loading = true
      this.error = null
      try {
        const response = await api.get('/employees', { params })
        // Calculate biodataCompletion for each employee
        const list = response.data.data.data || []
        list.forEach(emp => {
          let filled = 0
          let total = 0
          const check = (val) => { total++; if (val) filled++ }
          
          check(emp.name)
          check(emp.nrp)
          check(emp.gender)
          
          if (emp.detail) {
            const d = emp.detail
            check(d.nik)
            check(d.birth_place)
            check(d.birth_date && d.birth_date !== '0001-01-01T00:00:00Z')
            check(d.religion)
            check(d.blood_type)
            check(d.marital_status)
            check(d.address_ktp)
            check(d.phone_number)
            check(d.emergency_name)
            check(d.emergency_phone)
            check(d.npwp_number)
          } else {
            total += 11 // Assume 11 key detail fields if detail is null
          }
          
          emp.biodataCompletion = Math.round((filled / total) * 100)
          
          // Request photo if profile photo relation exists
          if (emp.profile_photo && emp.profile_photo.id) {
            api.get(`/files/${emp.profile_photo.id}/download`)
              .then(res => {
                if (res.data && res.data.data && res.data.data.download_url) {
                  emp.profilePhotoUrl = res.data.data.download_url
                }
              })
              .catch(err => console.error('Gagal mengambil foto profil:', err))
          }
        })
        
        this.employees = list
        this.totalData = response.data.data.total || 0
      } catch (err) {
        this.error = err.response?.data?.error || 'Gagal memuat data pegawai'
        console.error('Error fetching employees:', err)
      } finally {
        this.loading = false
      }
    },

    async fetchEmployeeDetail(id) {
      this.loading = true
      this.error = null
      try {
        const response = await api.get(`/employees/${id}`)
        this.selectedEmployee = response.data.data
        return this.selectedEmployee
      } catch (err) {
        this.error = err.response?.data?.error || 'Gagal memuat detail pegawai'
        throw err
      } finally {
        this.loading = false
      }
    },

    async createEmployee(payload) {
      this.loading = true
      this.error = null
      try {
        const response = await api.post('/employees', payload)
        return response.data
      } catch (err) {
        this.error = err.response?.data?.error || 'Gagal menambahkan pegawai'
        throw err
      } finally {
        this.loading = false
      }
    },

    async updateEmployee(id, payload) {
      this.loading = true
      this.error = null
      try {
        const response = await api.put(`/employees/${id}`, payload)
        return response.data
      } catch (err) {
        this.error = err.response?.data?.error || 'Gagal memperbarui pegawai'
        throw err
      } finally {
        this.loading = false
      }
    },

    async deleteEmployee(id) {
      this.loading = true
      this.error = null
      try {
        await api.delete(`/employees/${id}`)
      } catch (err) {
        this.error = err.response?.data?.error || 'Gagal menghapus pegawai'
        throw err
      } finally {
        this.loading = false
      }
    },

    async downloadExcel() {
      try {
        const response = await api.get('/employees/export', {
          responseType: 'blob'
        })
        const url = window.URL.createObjectURL(new Blob([response.data]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', `data_pegawai_amos.xlsx`)
        document.body.appendChild(link)
        link.click()
        link.remove()
      } catch (err) {
        console.error('Error downloading excel:', err)
        throw err
      }
    },

    // --- Master Data ---
    async fetchMasterData() {
      try {
        const [posRes, jsRes, deptRes, ctRes] = await Promise.all([
          api.get('/masters/positions'),
          api.get('/masters/job-sites'),
          api.get('/masters/departments'),
          api.get('/masters/contract-types')
        ])
        
        this.positions = posRes.data.data || []
        this.jobSites = jsRes.data.data || []
        this.departments = deptRes.data.data || []
        this.contractTypes = ctRes.data.data || []
      } catch (err) {
        console.error('Error fetching master data:', err)
      }
    },
    
    // --- Import Data ---
    async downloadTemplate() {
      try {
        const response = await api.get('/import/template', { responseType: 'blob' })
        const url = window.URL.createObjectURL(new Blob([response.data]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', `template_import_pegawai.xlsx`)
        document.body.appendChild(link)
        link.click()
        link.remove()
      } catch (err) {
        throw err
      }
    },
    
    async uploadImport(file) {
      this.loading = true
      this.error = null
      try {
        const formData = new FormData()
        formData.append('file', file)
        
        // Use undefined so the browser automatically sets multipart/form-data WITH the correct boundary
        const response = await api.post('/import/parse', formData, {
          headers: {
            'Content-Type': undefined
          }
        })
        return response.data.data
      } catch (err) {
        this.error = err.response?.data?.error || 'Gagal memproses file'
        throw err
      } finally {
        this.loading = false
      }
    },

    async fetchStaging(batchId) {
      try {
        const response = await api.get(`/import/staging/${batchId}`)
        return response.data.data
      } catch (err) {
        throw err
      }
    },

    async commitImport(batchId) {
      this.loading = true
      this.error = null
      try {
        const response = await api.post('/import/commit', { batch_id: batchId })
        return response.data
      } catch (err) {
        this.error = err.response?.data?.error || 'Gagal commit import'
        throw err
      } finally {
        this.loading = false
      }
    }
  }
})
