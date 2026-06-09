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
      }, toast.duration || 5000) // Diperpanjang sedikit agar progress terlihat
      
      return id
    },
    update(id, message, title) {
      const index = this.toasts.findIndex(t => t.id === id)
      if (index !== -1) {
        if (message) this.toasts[index].message = message
        if (title) this.toasts[index].title = title
      }
    },
    remove(id) {
      const index = this.toasts.findIndex(t => t.id === id)
      if (index !== -1) {
        this.toasts.splice(index, 1)
      }
    },
    success(message, title = 'Success', duration = 3000) {
      return this.add({ type: 'success', title, message, duration })
    },
    error(message, title = 'Error', duration = 3000) {
      return this.add({ type: 'error', title, message, duration })
    },
    info(message, title = 'Info', duration = 5000) {
      return this.add({ type: 'info', title, message, duration })
    }
  }
})
