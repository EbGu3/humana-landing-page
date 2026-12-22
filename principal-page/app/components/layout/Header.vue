<script setup lang="ts">
import { tabs, infoTabs } from '~/data/menus'

type Menu = 'about' | 'info'

const route     = useRoute()
const openMenu  = ref<Menu | null>(null)
const isMounted = ref(false)
const menuTabs  = computed(() => openMenu.value === 'info' ? infoTabs : tabs)

const isMobileMenuOpen = ref(false)
let desktopQuery: MediaQueryList | undefined

onMounted(() => {
  isMounted.value = true
  window.addEventListener('keydown', closeOnEscape)

  desktopQuery = window.matchMedia('(min-width: 901px)')
  desktopQuery.addEventListener('change', closeAllMenus)
})

onUnmounted(() => {
  window.removeEventListener('keydown', closeOnEscape)
  desktopQuery?.removeEventListener('change', closeAllMenus)
})

// Al cambiar entre móvil y escritorio no debe quedar abierto el menú del otro
const closeAllMenus = () => {
  openMenu.value         = null
  isMobileMenuOpen.value = false
}

const closeOnEscape = (event: KeyboardEvent) => {
  if (event.key === 'Escape') closeMenu()
}

const isCurrent = (hash: string) =>
       !openMenu.value
       && route.path === '/'
       && ((isMounted.value && route.hash) || '#inicio') === hash

const toggleMenu = (menu: Menu) => {
  openMenu.value = openMenu.value === menu ? null : menu
}

const closeMenu = () => {
  openMenu.value = null
}

</script>

<template>
  <header class="header">
    <img src="~/assets/images/imagen2.png" alt="Humana" class="logo">
    <nav class="nav" aria-label="Principal">
      <NuxtLink to="/#inicio" @click="closeMenu"                      class="font-size-nav" :class="{ current: isCurrent('#inicio') }"     >Inicio     </NuxtLink>
      <button   type="button"      @click="toggleMenu('about')"       class="font-size-nav" :aria-expanded="openMenu === 'about'" :class="{ current: !openMenu && ['/nosotros', '/epilepsia', '/psicocirugia', '/dolor', '/columna', '/parkinson', '/tumores'].includes(route.path) }">Acerca de  </button>
      <button   type="button"      @click="toggleMenu('info')"        class="font-size-nav" :aria-expanded="openMenu === 'info'" :class="{ current: !openMenu && ['/equipo', '/conocimiento'].includes(route.path) }">Información</button>
      <NuxtLink to="/#contacto" @click="closeMenu"                    class="font-size-nav" :class="{ current: isCurrent('#contacto') }"   >Contacto   </NuxtLink>
    </nav>

    <button
      type="button" class="menu-toggle" aria-label="Abrir menú" aria-haspopup="dialog"
      @click="isMobileMenuOpen = true"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
    </button>

    <LayoutMobileMenu v-if="isMobileMenuOpen" @close="isMobileMenuOpen = false" />

    <template v-if="openMenu">
      <div class="backdrop" @click="closeMenu" />
      <LayoutMegaMenu :key="openMenu" :tabs="menuTabs" class="dropdown" @navigate="closeMenu" />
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
  position:   sticky; /* la navegación queda visible al desplazar */
  top:        0;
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

.nav button[aria-expanded="true"],
.nav button.current {
  border-bottom-color: var(--secondary);
  color:               var(--secondary);
  font-weight:         bold;
}

.nav button:focus-visible {
  outline:        2px solid var(--secondary);
  outline-offset: 4px;
}

.dropdown {
  position:   absolute;
  top:        100%;
  left:       0;
  right:      0;
  z-index:    2;
  max-height: calc(100dvh - 143px); /* en pantallas bajas el menú se desplaza por dentro */
  overflow-y: auto;
}

.backdrop {
  position:   absolute;
  top:        100%;
  left:       0;
  right:      0;
  height:     100vh;
  background: rgb(0 0 0 / 45%);
}

.menu-toggle {
  display:     none;
  width:       44px;
  height:      44px;
  margin-left: auto;
  padding:     8px;
  border:      0;
  background:  none;
  color:       var(--primary);
  cursor:      pointer;
}

.menu-toggle svg {
  display:        block;
  width:          100%;
  height:         100%;
  fill:           none;
  stroke:         currentColor;
  stroke-width:   2;
  stroke-linecap: round;
}

@media (max-width: 900px) {
  .header      { padding: .75rem 1.25rem; }
  .logo        { height: 64px; }
  .nav         { display: none; }
  .menu-toggle { display: block; }
}
</style>
