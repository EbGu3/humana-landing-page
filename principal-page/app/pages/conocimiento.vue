<script setup lang="ts">
useSeoMeta({
  title:       'Investigación científica | Humana',
  description: 'Publicaciones y archivos de investigación científica de Humana.'
})
</script>

<template>
  <main>
    <KnowledgeCarousel />
  </main>
</template>

<style scoped>
main {
  display:        flex;
  flex:           1;
  flex-direction: column;
}
</style>
