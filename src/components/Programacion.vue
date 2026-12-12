<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  programa: { type: Array, required: true },
})

const diaActivo = ref(props.programa[0].id)

const diaSeleccionado = computed(() => props.programa.find((dia) => dia.id === diaActivo.value))
</script>

<template>
  <section id="programa" class="bg-slate-900 py-20">
    <div class="mx-auto max-w-4xl px-4 sm:px-6">
      <h2 class="text-center text-4xl font-black uppercase">Programación</h2>
      <div class="mt-8 flex justify-center gap-2" role="tablist" aria-label="Días del festival">
        <button
          v-for="dia in programa"
          :key="dia.id"
          type="button"
          role="tab"
          :aria-selected="dia.id === diaActivo"
          class="rounded-full px-4 py-2 text-sm font-bold transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 sm:px-6"
          :class="dia.id === diaActivo ? 'bg-fuchsia-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'"
          @click="diaActivo = dia.id"
        >
          {{ dia.dia }}
        </button>
      </div>
      <Transition
        mode="out-in"
        enter-active-class="transition duration-300"
        enter-from-class="opacity-0 translate-y-2"
        leave-active-class="transition duration-150"
        leave-to-class="opacity-0"
      >
        <ul :key="diaActivo" class="mt-8 space-y-3" role="tabpanel">
          <li
            v-for="actuacion in diaSeleccionado.actuaciones"
            :key="actuacion.hora + actuacion.artista"
            class="flex flex-col gap-1 rounded-xl bg-slate-800 p-4 sm:flex-row sm:items-center sm:gap-6"
          >
            <span class="text-xl font-black text-yellow-300 tabular-nums">{{ actuacion.hora }}</span>
            <span class="flex-1 text-lg font-bold">{{ actuacion.artista }}</span>
            <span class="text-sm text-slate-400">{{ actuacion.escenario }}</span>
          </li>
        </ul>
      </Transition>
    </div>
  </section>
</template>
