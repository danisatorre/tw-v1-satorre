<script setup>
defineProps({
  artistas: { type: Array, required: true },
})
</script>

<template>
  <section id="cartel" class="mx-auto max-w-6xl px-4 py-20 sm:px-6">
    <h2 class="text-center text-4xl font-black uppercase">Cartel</h2>
    <p class="mt-2 text-center text-slate-400">Tres días, dos escenarios y una carpa nocturna</p>
    <div class="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
      <article
        v-for="artista in artistas"
        :key="artista.id"
        class="group relative overflow-hidden rounded-2xl"
        :class="artista.cabeza ? 'md:col-span-1 lg:col-span-2 lg:row-span-2' : ''"
      >
        <img
          :src="artista.imagen"
          :alt="artista.nombre"
          class="aspect-square h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
        <div class="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 to-transparent p-4">
          <h3 class="font-black uppercase" :class="artista.cabeza ? 'text-2xl lg:text-4xl' : 'text-lg'">
            {{ artista.nombre }}
          </h3>
          <p class="text-sm text-slate-300">{{ artista.genero }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
