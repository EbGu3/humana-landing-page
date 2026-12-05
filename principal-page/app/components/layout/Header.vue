<script setup lang="ts">
const route      = useRoute()
const isMenuOpen = ref(false)
const isMounted  = ref(false)

onMounted(() => {
  isMounted.value = true
  window.addEventListener('keydown', closeOnEscape)
})

onUnmounted(() => window.removeEventListener('keydown', closeOnEscape))

const closeOnEscape = (event: KeyboardEvent) => {
  if (event.key === 'Escape') isMenuOpen.value = false
}

const isCurrent = (hash: string) =>
       !isMenuOpen.value
       && ((isMounted.value && route.hash) || '#inicio') === hash

const changeStatusMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}

</script>

<template>
  <header class="header">
    <img src="~/assets/images/imagen2.png" alt="Humana" class="logo">
    <nav class="nav" aria-label="Principal">
      <NuxtLink to="/#inicio" @click="closeMenu"                      class="font-size-nav" :class="{ current: isCurrent('#inicio') }"     >Inicio     </NuxtLink>
      <button   type="button"      @click="changeStatusMenu()"  class="font-size-nav" :aria-expanded="isMenuOpen"                          >Acerca de  </button>
      <NuxtLink to="/#informacion" @click="closeMenu"                 class="font-size-nav" :class="{ current: isCurrent('#informacion') }">Información</NuxtLink>
      <NuxtLink to="/#contacto" @click="closeMenu"                    class="font-size-nav" :class="{ current: isCurrent('#contacto') }"   >Contacto   </NuxtLink>
    </nav>

    <template v-if="isMenuOpen">
      <div class="backdrop" @click="isMenuOpen = false" />
      <LayoutMegaMenu class="dropdown" />
    </template>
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
  color:     var(--secondary);
  transform: translateY(-5px);
}

.nav a.current {
  border-bottom-color: var(--secondary);
  color:               var(--secondary);
  font-weight:         bold;
}

.header {
  position:   relative;
  z-index:    20;
  background: #fff;
}

.nav button {
  min-height:    44px;
  padding:       0;
  border:        0;
  border-bottom: 2px solid transparent;
  background:    none;
  cursor:        pointer;
  font-family:   inherit;
  font-weight:   500;
  color:         var(--primary);
}

.nav button:hover,
.nav button[aria-expanded="true"] {
  color: var(--secondary);
  font-weight:         bold;
}

.nav button[aria-expanded="true"] {
  border-bottom-color: var(--secondary);
}

.nav button:focus-visible {
  outline:        2px solid var(--secondary);
  outline-offset: 4px;
}

.dropdown {
  position: absolute;
  top:      100%;
  left:     0;
  right:    0;
  z-index:  2;
}

.backdrop {
  position:   absolute;
  top:        100%;
  left:       0;
  right:      0;
  height:     100vh;
  background: rgb(0 0 0 / 45%);
}
</style>
