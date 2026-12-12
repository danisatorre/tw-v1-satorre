<script setup>
import Cabecera from './components/Cabecera.vue'
import CuentaAtras from './components/CuentaAtras.vue'
import { festival } from './data/festival'
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-white">
    <Cabecera :festival="festival">
      <CuentaAtras :fecha="festival.fechaInicio" />
    </Cabecera>
  </div>
</template>