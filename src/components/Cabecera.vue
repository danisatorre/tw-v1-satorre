<script setup>
defineProps({
  festival: { type: Object, required: true },
})

const enlaces = [
  { href: '#cartel', texto: 'Cartel' },
  { href: '#programa', texto: 'Programa' },
  { href: '#entradas', texto: 'Entradas' },
]
</script>

<template>
  <header class="relative flex min-h-screen flex-col bg-gradient-to-br from-fuchsia-600 via-purple-700 to-indigo-900">
    <nav class="mx-auto flex w-full max-w-6xl flex-col items-center gap-3 px-4 py-5 sm:flex-row sm:justify-between sm:px-6" aria-label="Principal">
      <a href="#" class="text-lg font-black uppercase tracking-widest">{{ festival.nombre }}</a>
      <ul class="flex gap-4 text-sm font-semibold sm:gap-8">
        <li v-for="enlace in enlaces" :key="enlace.href">
          <a :href="enlace.href" class="rounded transition hover:text-yellow-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300">
            {{ enlace.texto }}
          </a>
        </li>
      </ul>
    </nav>
    <div class="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-12 text-center sm:px-6">
      <p class="animate-pulse rounded-full bg-white/15 px-4 py-1 text-sm font-semibold uppercase tracking-widest">
        Edición {{ festival.edicion }}
      </p>
      <h1 class="mt-6 text-5xl font-black uppercase leading-none sm:text-7xl lg:text-8xl">
        {{ festival.nombre }}
      </h1>
      <p class="mt-4 text-lg text-fuchsia-100 sm:text-2xl">{{ festival.fechasTexto }}</p>
      <p class="mt-1 text-fuchsia-200">{{ festival.lugar }}</p>
      <slot />
      <a
        href="#entradas"
        class="mt-10 rounded-full bg-yellow-300 px-8 py-4 font-bold text-slate-900 shadow-lg transition duration-300 hover:scale-105 hover:bg-yellow-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-yellow-100"
      >
        Comprar entradas
      </a>
    </div>
  </header>
</template>
