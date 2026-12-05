<script setup lang="ts">
const route = useRoute()

const isCurrent = (hash: string) => (route.hash || '#inicio') === hash
</script>

<template>
  <header class="header">
    <img src="~/assets/images/imagen2.png" alt="Humana" class="logo">
    <nav class="nav" aria-label="Principal">
      <NuxtLink to="/#inicio"      class="font-size-nav" :class="{ current: isCurrent('#inicio') }"     >Inicio     </NuxtLink>
      <NuxtLink to="/#acerca"      class="font-size-nav" :class="{ current: isCurrent('#acerca') }"     >Acerca de  </NuxtLink>
      <NuxtLink to="/#informacion" class="font-size-nav" :class="{ current: isCurrent('#informacion') }">Información</NuxtLink>
      <NuxtLink to="/#contacto"    class="font-size-nav" :class="{ current: isCurrent('#contacto') }"   >Contacto   </NuxtLink>
    </nav>
  </header>
</template>

<style scoped>
.header {
  display:       flex;
  flex-wrap:     wrap;
  align-items:   center;
  padding:       1rem 4rem;
  border-bottom: 1px solid var(--quinary) !important;
}

.logo {
  display: block;
  height:  110px;
  width:   auto;
}

.nav {
  display:   flex;
  flex-wrap: wrap;
  gap:       32px;
  margin:    0 auto;
}

.nav a {
  display:         flex;
  align-items:     center;
  min-height:      44px;
  box-sizing:      border-box;
  border-bottom:   2px solid transparent;
  color:           var(--primary);
  font-weight:     500;
  text-decoration: none;
}

.nav a:hover {
  color: var(--secondary);
  transform: translateY(-5px);
}

.nav a.current {
  border-bottom-color: var(--secondary);
  color: var(--secondary);
  font-weight: 600;
}

</style>
