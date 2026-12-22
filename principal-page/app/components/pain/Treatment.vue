<script setup lang="ts">
import { treatment } from '~/data/pain'
</script>

<template>
  <SpecialtyCases id="tratamiento" :content="treatment" plain reverse prev="#causas" />
</template>
