<script setup lang="ts">
import { cause } from '~/data/parkinson'
</script>

<template>
  <SpecialtyStatement id="causa" :content="cause" bold-last prev="#medidas" next="#cirugia" />
</template>
