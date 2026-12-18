<script setup lang="ts">
import { levels } from '~/data/spine'
</script>

<template>
  <EpilepsyAccordion id="niveles" :content="levels" reverse prev="#funciones" />
</template>
