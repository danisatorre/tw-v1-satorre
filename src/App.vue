<script setup>
import Cabecera from './components/Cabecera.vue'
import CuentaAtras from './components/CuentaAtras.vue'
import Cartel from './components/Cartel.vue'
import Programacion from './components/Programacion.vue'
import Entradas from './components/Entradas.vue'
import PieDePagina from './components/PieDePagina.vue'
import { festival, artistas, programa, entradas, redes } from './data/festival'
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-white">
    <Cabecera :festival="festival">
      <CuentaAtras :fecha="festival.fechaInicio" />
    </Cabecera>
    <main>
      <Cartel :artistas="artistas" />
      <Programacion :programa="programa" />
      <Entradas :entradas="entradas" />
    </main>
    <PieDePagina :festival="festival" :redes="redes" />
  </div>
</template>
