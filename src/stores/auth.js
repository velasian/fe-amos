import { defineStore } from 'pinia'
import api from '../api/axios'
import router from '../router'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null,
        token: null,
        loading: false,
        error: null
    }),
    getters: {
        isAuthenticated: (state) => !!state.user && !!state.token
    },
    actions: {
        async login(credentials) {
            this.loading = true
            this.error = null
            try {
                const response = await api.post('/auth/login', credentials)
                const { user, access_token } = response.data 

                // Mencegah pegawai masuk ke web admin
                if (user.role === 'employee') {
                    throw new Error('Akses Ditolak: Pegawai harap menggunakan Aplikasi Mobile AMOS untuk masuk.')
                }

                this.token = access_token || null
                this.user = user

                return { success: true }
            } catch (error) {
                console.error('Login failed:', error)
                // Tangkap error kustom atau dari response backend
                this.error = error.message || error.response?.data?.error || 'Login gagal. Periksa kembali email/NRP dan kata sandi Anda.'
                throw error
            } finally {
                this.loading = false
            }
        },
        async logout() {
            try {
                // Wait for any potential API logout call
                // await api.post('/auth/logout');
            } catch (e) {
                console.error("Logout API failed", e);
            }

            this.user = null
            this.token = null
            this.error = null
            
            router.push({ name: 'Login' })
        },
        async forgotPassword(email) {
            try {
                const res = await api.post('/auth/forgot-password', { email })
                return res.data
            } catch (error) {
                throw error.response?.data?.error || 'Gagal mengirim email OTP.'
            }
        },
        async verifyOtp(email, otp) {
            try {
                const res = await api.post('/auth/verify-otp', { email, otp })
                return res.data
            } catch (error) {
                throw error.response?.data?.error || 'Kode OTP tidak valid.'
            }
        },
        async resetPassword(email, otp, new_password) {
            try {
                const res = await api.post('/auth/reset-password', { email, otp, new_password })
                return res.data
            } catch (error) {
                throw error.response?.data?.error || 'Gagal mengubah kata sandi.'
            }
        }
    },
    persist: {
        key: 'amos-auth',
        pick: ['user', 'token']
    }
})
