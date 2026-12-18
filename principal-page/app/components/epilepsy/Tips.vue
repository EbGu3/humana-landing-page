<script setup lang="ts">
import { tips } from '~/data/epilepsy'
</script>

<template>
  <EpilepsyAccordion id="consejos" :content="tips" reverse prev="#protocolo" />
</template>
