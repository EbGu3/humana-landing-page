<script setup lang="ts">
import { candidates } from '~/data/psychosurgery'
</script>

<template>
  <SpecialtyCases id="candidatos" :content="candidates" prev="#ayuda" />
</template>
