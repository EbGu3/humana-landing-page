<script setup lang="ts">
import { endoscopy } from '~/data/tumors'
</script>

<template>
  <EpilepsyAccordion id="endoscopia" :content="endoscopy" tall prev="#estereotaxia" next="#radiocirugia" />
</template>
