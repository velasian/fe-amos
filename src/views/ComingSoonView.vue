<template>
  <div class="h-full w-full flex flex-col items-center justify-center p-8 text-center animate-fade-in">
    <div class="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6 shadow-inner text-gray-400">
      <svg class="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    </div>
    <h2 class="text-3xl font-bold text-gray-900 mb-2">Segera Hadir</h2>
    <p class="text-gray-500 max-w-md">
      Halaman <strong class="text-amos-primary">{{ route.name }}</strong> ini masih dalam tahap pengembangan. Fitur ini akan segera tersedia dalam waktu dekat.
    </p>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
</script>
