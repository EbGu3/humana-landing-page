<script setup lang="ts">
import { help } from '~/data/psychosurgery'
</script>

<template>
  <SpecialtyIntro id="ayuda" :content="help" bold-last label="¿Cómo te podemos ayudar?" next="#candidatos" />
</template>
