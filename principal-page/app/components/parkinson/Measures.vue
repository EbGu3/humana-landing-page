<script setup lang="ts">
import { measures } from '~/data/parkinson'
</script>

<template>
  <SpecialtyCases id="medidas" :content="measures" plain prev="#que-es" next="#causa" />
</template>
