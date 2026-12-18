<script setup lang="ts">
import { types } from '~/data/tumors'
</script>

<template>
  <EpilepsyAccordion id="tipos-de-tumores" :content="types" tall tone prev="#tumores" next="#neuronavegador" />
</template>
