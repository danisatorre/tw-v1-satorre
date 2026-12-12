<script setup>
import Cabecera from './components/Cabecera.vue'
import CuentaAtras from './components/CuentaAtras.vue'
import Cartel from './components/Cartel.vue'
import Programacion from './components/Programacion.vue'
import { festival, artistas, programa } from './data/festival'
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-white">
    <Cabecera :festival="festival">
      <CuentaAtras :fecha="festival.fechaInicio" />
    </Cabecera>
    <main>
      <Cartel :artistas="artistas" />
      <Programacion :programa="programa" />
    </main>
  </div>
</template>