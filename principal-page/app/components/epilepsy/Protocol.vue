<script setup lang="ts">
import { protocol } from '~/data/epilepsy'
</script>

<template>
  <EpilepsyAccordion id="protocolo" :content="protocol" tone next="#consejos" />
</template>
