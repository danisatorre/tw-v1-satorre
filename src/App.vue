<script setup>
import Cabecera from './components/Cabecera.vue'
import { festival } from './data/festival'
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-white">
    <Cabecera :festival="festival" />
  </div>
</template>