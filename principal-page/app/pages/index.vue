<script setup lang="ts">
useSeoMeta({
  title:       'Humana | Centro de Epilepsia y Neurocirugía Funcional',
  description: 'Especialistas en enfermedades neurológicas de difícil control.'
})
</script>

<template>
  <main>
    <div class="first-screen">
      <HomeHero />
    </div>
    <HomeSpecialties />
    <HomeTestimonials />
    <HomeJourney />
  </main>
</template>

<style scoped>
main {
  display:        flex;
  flex:           1;
  flex-direction: column;
}

.first-screen {
  display:        flex;
  flex-direction: column;
  min-height:     calc(100dvh - 143px);
}

@media (max-width: 900px) {
  /* svh = alto con las barras del navegador visibles, así la siguiente sección no asoma en el iPhone */
  .first-screen { min-height: calc(100svh - 89px); }
}
</style>
