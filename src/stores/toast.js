import { defineStore } from 'pinia'

export const useToastStore = defineStore('toast', {
  state: () => ({
    toasts: []
  }),
  actions: {
    add(toast) {
      const id = Date.now().toString()
      this.toasts.push({
        id,
        type: toast.type || 'info', // success, error, warning, info
        title: toast.title || '',
        message: toast.message,
        duration: toast.duration || 3000
      })
      
      setTimeout(() => {
        this.remove(id)
      }, toast.duration || 3000)
    },
    remove(id) {
      const index = this.toasts.findIndex(t => t.id === id)
      if (index !== -1) {
        this.toasts.splice(index, 1)
      }
    },
    success(message, title = 'Success') {
      this.add({ type: 'success', title, message })
    },
    error(message, title = 'Error') {
      this.add({ type: 'error', title, message })
    }
  }
})
