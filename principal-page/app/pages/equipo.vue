<script setup lang="ts">
useSeoMeta({
  title:       'Equipo médico | Humana',
  description: 'Conoce a los especialistas de Humana.'
})
</script>

<template>
  <main>
    <TeamDoctorCarousel />
    <TeamDoctorList />
  </main>
</template>

<style scoped>
main {
  display:        flex;
  flex:           1;
  flex-direction: column;
}
</style>
