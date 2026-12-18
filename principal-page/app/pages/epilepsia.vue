<script setup lang="ts">
useSeoMeta({
  title:       'Epilepsia | Humana',
  description: 'Estudio, tratamiento y cirugía de la epilepsia en Humana.'
})
</script>

<template>
  <main>
    <EpilepsySection />
    <EpilepsyHelp />
    <EpilepsyCure />
    <EpilepsyProtocol />
    <EpilepsyTips />
  </main>
</template>

<style scoped>
main {
  display:        flex;
  flex:           1;
  flex-direction: column;
}
</style>
