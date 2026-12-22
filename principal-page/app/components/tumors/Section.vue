<script setup lang="ts">
import { tumors } from '~/data/tumors'
</script>

<template>
  <SpecialtyHero id="tumores" :content="tumors" next="#tipos-de-tumores" />
</template>
