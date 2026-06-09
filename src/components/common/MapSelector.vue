<template>
  <div class="flex flex-col h-full">
    <!-- Map Container -->
    <div class="relative w-full h-[320px] rounded-2xl overflow-hidden border border-slate-200 shadow-inner z-0">
      <div ref="mapContainer" class="w-full h-full z-0"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const props = defineProps({
  lat: { type: [Number, String], default: -2.9228 }, // Rantau, Kalimantan Selatan
  lng: { type: [Number, String], default: 115.1432 },
  radius: { type: [Number, String], default: 100 },
  minRadius: { type: Number, default: 10 },
  maxRadius: { type: Number, default: 1000 }
})

const emit = defineEmits(['update:lat', 'update:lng', 'update:radius'])

const mapContainer = ref(null)
let map = null
let marker = null
let circle = null

// Custom marker icon to avoid webpack/vite image path issues with default Leaflet icon
const customIcon = L.divIcon({
  className: 'custom-pin',
  html: `<div style="background-color: #0d9488; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.3);"></div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12]
})

const initMap = () => {
  const initialLat = Number(props.lat) || -2.9228
  const initialLng = Number(props.lng) || 115.1432
  const initialRadius = Number(props.radius) || 100

  // Create map
  map = L.map(mapContainer.value).setView([initialLat, initialLng], 15)

  // Add tile layer (OpenStreetMap)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map)

  // Add draggable marker
  marker = L.marker([initialLat, initialLng], {
    icon: customIcon,
    draggable: true
  }).addTo(map)

  // Add circle to represent radius
  circle = L.circle([initialLat, initialLng], {
    color: '#0d9488',
    fillColor: '#14b8a6',
    fillOpacity: 0.2,
    radius: initialRadius
  }).addTo(map)

  // Event listeners
  marker.on('drag', (e) => {
    const position = marker.getLatLng()
    circle.setLatLng(position)
  })

  // Memungkinkan klik langsung di mana saja pada peta untuk memindahkan pin
  map.on('click', (e) => {
    const position = e.latlng
    marker.setLatLng(position)
    circle.setLatLng(position)
    emit('update:lat', position.lat)
    emit('update:lng', position.lng)
  })

  // Memaksa render ulang ukuran agar tidak glitch di dalam modal
  setTimeout(() => {
    if (map) map.invalidateSize()
  }, 300)
}

// Watchers in case parent changes values (e.g. switching edit item)
watch([() => props.lat, () => props.lng], ([newLat, newLng]) => {
  if (marker && circle && map) {
    const lat = Number(newLat) || -2.9228
    const lng = Number(newLng) || 115.1432
    const newPos = new L.LatLng(lat, lng)
    
    // Only update if it's different to prevent infinite loop with dragend
    const currentPos = marker.getLatLng()
    if (Math.abs(currentPos.lat - newPos.lat) > 0.00001 || Math.abs(currentPos.lng - newPos.lng) > 0.00001) {
      marker.setLatLng(newPos)
      circle.setLatLng(newPos)
      map.setView(newPos, map.getZoom(), { animate: true })
    }
  }
})

watch(() => props.radius, (newRadius) => {
  if (circle) {
    circle.setRadius(Number(newRadius) || 100)
  }
})

onMounted(() => {
  // Give it a small tick to ensure the container has dimensions
  setTimeout(() => {
    initMap()
  }, 200)
  
  // Gunakan ResizeObserver untuk menangani jika modal animasi selesai
  const resizeObserver = new ResizeObserver(() => {
    if (map) map.invalidateSize()
  })
  if (mapContainer.value) {
    resizeObserver.observe(mapContainer.value)
  }
})

onUnmounted(() => {
  if (map) {
    map.remove()
    map = null
  }
})
</script>

<style scoped>
/* Fix z-index issues where map layers overlap modal */
.leaflet-container {
  z-index: 1 !important;
}
</style>
