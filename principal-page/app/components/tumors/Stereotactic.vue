<script setup lang="ts">
import { stereotactic } from '~/data/tumors'
</script>

<template>
  <EpilepsyAccordion id="radiocirugia-estereotactica" :content="stereotactic" reverse tall prev="#radiocirugia" next="#tratamientos" />
</template>
