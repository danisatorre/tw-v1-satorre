<script setup>
defineProps({
  entradas: { type: Array, required: true },
})
</script>

<template>
  <section id="entradas" class="mx-auto max-w-6xl px-4 py-20 sm:px-6">
    <h2 class="text-center text-4xl font-black uppercase">Entradas</h2>
    <div class="mt-10 grid gap-6 md:grid-cols-3 md:items-center">
      <article
        v-for="entrada in entradas"
        :key="entrada.id"
        class="relative flex flex-col rounded-2xl p-8 transition duration-300 hover:-translate-y-1"
        :class="
          entrada.recomendada
            ? 'bg-gradient-to-b from-fuchsia-600 to-purple-800 shadow-2xl shadow-fuchsia-900/50 ring-4 ring-yellow-300 md:scale-105'
            : 'bg-slate-800'
        "
      >
        <span
          v-if="entrada.recomendada"
          class="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-yellow-300 px-4 py-1 text-xs font-black uppercase text-slate-900"
        >
          Recomendada
        </span>
        <h3 class="text-xl font-bold">{{ entrada.nombre }}</h3>
        <p class="mt-4 text-5xl font-black">{{ entrada.precio }} €</p>
        <ul class="mt-6 flex-1 space-y-2 text-sm">
          <li v-for="ventaja in entrada.ventajas" :key="ventaja" class="flex gap-2">
            <span class="text-yellow-300" aria-hidden="true">✓</span>
            {{ ventaja }}
          </li>
        </ul>
        <button
          type="button"
          class="mt-8 rounded-full px-6 py-3 font-bold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-yellow-100"
          :class="entrada.recomendada ? 'bg-yellow-300 text-slate-900 hover:bg-yellow-200' : 'bg-white/10 hover:bg-white/20'"
        >
          Comprar
        </button>
      </article>
    </div>
  </section>
</template>
