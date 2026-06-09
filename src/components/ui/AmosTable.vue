<template>
  <div class="overflow-hidden bg-white rounded-4xl border border-gray-100 shadow-sm">
    <div v-if="$slots.header || title" class="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
      <slot name="header">
        <h3 class="text-lg font-semibold text-gray-800">{{ title }}</h3>
      </slot>
      <slot name="action"></slot>
    </div>
    
    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-100">
        <thead class="bg-gray-50/50">
          <tr>
            <th 
              v-for="(col, index) in columns" 
              :key="index"
              scope="col" 
              class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap"
            >
              {{ col.label }}
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-50">
          <tr v-if="loading" class="animate-pulse">
            <td :colspan="columns.length" class="px-6 py-12 text-center text-slate-400">
              <div class="flex flex-col items-center justify-center gap-3">
                <div class="w-8 h-8 border-4 border-slate-100 border-t-teal-500 rounded-full animate-spin"></div>
                <span class="font-medium">Memuat data...</span>
              </div>
            </td>
          </tr>
          <tr v-else-if="!data || data.length === 0">
            <td :colspan="columns.length" class="px-6 py-16 text-center text-slate-400">
              <div class="flex flex-col items-center justify-center gap-3">
                <svg class="w-12 h-12 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
                <span class="font-medium text-slate-500">Tidak ada data yang tersedia</span>
              </div>
            </td>
          </tr>
          <tr 
            v-else
            v-for="(row, rowIndex) in data" 
            :key="rowIndex"
            class="hover:bg-amos-light/50 transition-colors"
          >
            <td 
              v-for="(col, colIndex) in columns" 
              :key="colIndex"
              class="px-6 py-4 whitespace-nowrap text-sm text-gray-700"
            >
              <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]">
                {{ row[col.key] }}
              </slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination Footer Placeholder -->
    <div v-if="$slots.pagination" class="px-6 py-4 border-t border-gray-100 bg-gray-50/30">
      <slot name="pagination"></slot>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: ''
  },
  columns: {
    type: Array,
    required: true,
    // example: [{ key: 'name', label: 'Name' }]
  },
  data: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  }
})
</script>
