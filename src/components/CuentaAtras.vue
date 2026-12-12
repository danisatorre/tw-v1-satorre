<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  fecha: { type: String, required: true },
})

const ahora = ref(Date.now())
let intervalo = null

onMounted(() => {
  intervalo = setInterval(() => {
    ahora.value = Date.now()
  }, 1000)
})

onUnmounted(() => {
  clearInterval(intervalo)
})

const restante = computed(() => Math.max(0, new Date(props.fecha).getTime() - ahora.value))

const bloques = computed(() => {
  const segundosTotales = Math.floor(restante.value / 1000)
  return [
    { etiqueta: 'Días', valor: Math.floor(segundosTotales / 86400) },
    { etiqueta: 'Horas', valor: Math.floor((segundosTotales % 86400) / 3600) },
    { etiqueta: 'Minutos', valor: Math.floor((segundosTotales % 3600) / 60) },
    { etiqueta: 'Segundos', valor: segundosTotales % 60 },
  ]
})
</script>

<template>
  <div class="mt-10" aria-live="off">
    <p v-if="restante === 0" class="text-2xl font-bold text-yellow-300">¡El festival ya ha empezado!</p>
    <div v-else class="grid grid-cols-4 gap-2 sm:gap-4">
      <div
        v-for="bloque in bloques"
        :key="bloque.etiqueta"
        class="rounded-xl bg-white/10 px-3 py-3 backdrop-blur sm:px-6 sm:py-4"
      >
        <span class="block text-3xl font-black tabular-nums sm:text-5xl">{{ String(bloque.valor).padStart(2, '0') }}</span>
        <span class="text-xs uppercase tracking-wide text-fuchsia-100 sm:text-sm">{{ bloque.etiqueta }}</span>
      </div>
    </div>
  </div>
</template>
