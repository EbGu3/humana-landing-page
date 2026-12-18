<script setup lang="ts">
import { navigator } from '~/data/tumors'
</script>

<template>
  <SpecialtyStatement id="neuronavegador" :content="navigator" bold-last plain prev="#tipos-de-tumores" next="#estereotaxia" />
</template>
