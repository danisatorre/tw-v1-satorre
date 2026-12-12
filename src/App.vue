<script setup>
import Cabecera from './components/Cabecera.vue'
import CuentaAtras from './components/CuentaAtras.vue'
import Cartel from './components/Cartel.vue'
import { festival, artistas } from './data/festival'
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-white">
    <Cabecera :festival="festival">
      <CuentaAtras :fecha="festival.fechaInicio" />
    </Cabecera>
    <main>
      <Cartel :artistas="artistas" />
    </main>
  </div>
</template>