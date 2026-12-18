<script setup lang="ts">
import { epilepsy } from '~/data/epilepsy'
</script>

<template>
  <SpecialtyHero id="epilepsia" :content="{ ...epilepsy, accent: epilepsy.accent() }" next="#ayuda" />
</template>
