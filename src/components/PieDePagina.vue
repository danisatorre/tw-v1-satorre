<script setup>
defineProps({
  festival: { type: Object, required: true },
  redes: { type: Array, required: true },
})
</script>

<template>
  <footer class="border-t border-slate-800 py-10">
    <div class="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 sm:flex-row sm:justify-between sm:px-6">
      <p class="font-black uppercase tracking-widest">{{ festival.nombre }} {{ festival.edicion }}</p>
      <ul class="flex gap-3">
        <li v-for="red in redes" :key="red.nombre">
          <a
            :href="red.url"
            target="_blank"
            rel="noreferrer"
            :aria-label="red.nombre"
            class="grid h-11 w-11 place-items-center rounded-full bg-slate-800 text-sm font-bold transition hover:bg-fuchsia-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
          >
            {{ red.inicial }}
          </a>
        </li>
      </ul>
      <p class="text-sm text-slate-500">© {{ festival.edicion }} · Proyecto de clase</p>
    </div>
  </footer>
</template>
