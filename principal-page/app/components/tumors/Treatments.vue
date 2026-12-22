<script setup lang="ts">
import { treatments, treatmentItems } from '~/data/tumors'
</script>

<template>
  <KnowledgeCarousel id="tratamientos" :content="treatments" :items="treatmentItems" tag="h2" prev-id="#radiocirugia-estereotactica" />
</template>
