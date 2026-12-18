<script setup lang="ts">
import { tabs, infoTabs } from '~/data/menus'

type Section = 'especialistas' | 'nosotros' | 'informacion'

const emit        = defineEmits<{ close: [] }>()
const route       = useRoute()
const dialog      = useTemplateRef<HTMLDialogElement>('dialog')
const openSection = ref<Section | null>(null)

const specialties = tabs.find(tab => tab.label === 'Especialidades')!.items
const aboutLinks  = tabs.find(tab => tab.label === 'Nosotros')!.items
const infoLinks   = infoTabs.flatMap(tab => tab.items)

// showModal() da gratis el cierre con Esc y mantiene el foco dentro del menú
onMounted(() => dialog.value?.showModal())

const toggle = (section: Section) => {
  openSection.value = openSection.value === section ? null : section
}

// Con una sección desplegada, solo ella se ve seleccionada
const isCurrent = (hash: string) =>
       !openSection.value && route.path === '/' && (route.hash || '#inicio') === hash

const close = () => emit('close')
</script>

<template>
  <dialog ref="dialog" class="mobile-menu" aria-labelledby="mobile-menu-title" @close="close">
    <div class="top">
      <img src="~/assets/images/imagen2.png" alt="Humana" class="logo">
      <button type="button" class="close" aria-label="Cerrar menú" @click="close">
        <svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
    </div>

    <div class="content">
      <p class="eyebrow">Menú</p>
      <h2 id="mobile-menu-title" class="title">Explora</h2>

      <nav aria-label="Principal móvil">
        <ul class="list">
          <li>
            <NuxtLink to="/#inicio" class="row" :class="{ current: isCurrent('#inicio') }" @click="close">
              <span class="badge">
                <svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10" /></svg>
              </span>
              <span>Inicio</span>
            </NuxtLink>
          </li>

          <li>
            <button type="button" class="row" :aria-expanded="openSection === 'nosotros'" @click="toggle('nosotros')">
              <span class="badge">
                <svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M12 20s-8-4.8-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.2-8 11-8 11z" /></svg>
              </span>
              <span>Nosotros</span>
              <span class="chevron">
                <svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
              </span>
            </button>
            <ul v-if="openSection === 'nosotros'" class="sublist">
              <li v-for="item in aboutLinks" :key="item.id">
                <NuxtLink :to="item.link || '#'" class="sublink" @click="close">{{ item.label }}</NuxtLink>
              </li>
            </ul>
          </li>

          <li>
            <button type="button" class="row" :aria-expanded="openSection === 'especialistas'" @click="toggle('especialistas')">
              <span class="badge">
                <svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M16 3.5a4 4 0 0 1 0 7.5M18 14.5a6 6 0 0 1 4 5.5v1" /></svg>
              </span>
              <span>Especialidades</span>
              <span class="chevron">
                <svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
              </span>
            </button>
            <ul v-if="openSection === 'especialistas'" class="sublist">
              <li v-for="item in specialties" :key="item.id">
                <NuxtLink :to="item.link || '/#especialidades'" class="sublink" @click="close">{{ item.label }}</NuxtLink>
              </li>
            </ul>
          </li>

          <li>
            <button type="button" class="row" :aria-expanded="openSection === 'informacion'" @click="toggle('informacion')">
              <span class="badge">
                <svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01" /></svg>
              </span>
              <span>Información</span>
              <span class="chevron">
                <svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
              </span>
            </button>
            <ul v-if="openSection === 'informacion'" class="sublist">
              <li v-for="item in infoLinks" :key="item.id">
                <NuxtLink :to="item.link || '#'" class="sublink" @click="close">{{ item.label }}</NuxtLink>
              </li>
            </ul>
          </li>

          <li>
            <NuxtLink to="/#contacto" class="row" :class="{ current: isCurrent('#contacto') }" @click="close">
              <span class="badge">
                <svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
              </span>
              <span>Contacto</span>
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </dialog>
</template>

<style scoped>
.mobile-menu {
  box-sizing: border-box;
  width:      100%;
  max-width:  100%;
  height:     100dvh;
  max-height: 100dvh;
  margin:     0;
  padding:    0;
  border:     0;
  background: #fff;
  color:      var(--primary);
  font-family: 'Inter', sans-serif;
}

.mobile-menu[open] {
  display:        flex;
  flex-direction: column;
}

button {
  border:      0;
  background:  none;
  cursor:      pointer;
  font-family: inherit;
}

.top {
  display:         flex;
  align-items:     center;
  justify-content: space-between;
  padding:         14px 20px;
  border-bottom:   1px solid var(--quinary);
}

.logo {
  display: block;
  height:  60px;
  width:   auto;
}

.close {
  display:         flex;
  align-items:     center;
  justify-content: center;
  width:           44px;
  height:          44px;
  padding:         0;
  color:           var(--primary);
}

.icon {
  width:           22px;
  height:          22px;
  fill:            none;
  stroke:          currentColor;
  stroke-width:    1.8;
  stroke-linecap:  round;
  stroke-linejoin: round;
}

.content {
  flex:                1;
  min-height:          0;
  overflow-y:          auto;
  overscroll-behavior: contain;
  padding:             28px 20px 16px;
}

.eyebrow {
  margin:         0 0 6px;
  color:          var(--secondary);
  font-size:      12px;
  font-weight:    600;
  letter-spacing: .2em;
  text-transform: uppercase;
}

.title {
  margin:      0 0 24px;
  font-family: 'Playfair Display', serif;
  font-size:   40px;
  font-weight: 600;
}

.list,
.sublist {
  margin:     0;
  padding:    0;
  list-style: none;
}

.list {
  display:        flex;
  flex-direction: column;
  gap:            6px;
}

.row {
  display:         flex;
  align-items:     center;
  gap:             14px;
  box-sizing:      border-box;
  width:           100%;
  min-height:      64px;
  padding:         10px 12px;
  border-radius:   16px;
  color:           var(--primary);
  font-size:       18px;
  font-weight:     500;
  text-align:      left;
  text-decoration: none;
}

.row.current,
.row[aria-expanded="true"] {
  background: #eaf3f9;
}

.row:focus-visible {
  outline:        2px solid var(--secondary);
  outline-offset: -2px;
}

.badge,
.chevron {
  display:         flex;
  flex:            none;
  align-items:     center;
  justify-content: center;
  border-radius:   50%;
}

.badge {
  width:      44px;
  height:     44px;
  background: #dcecf6;
  color:      var(--secondary);
}

.chevron {
  width:       32px;
  height:      32px;
  margin-left: auto;
  background:  var(--senary);
  transition:  transform .2s;
}

.row[aria-expanded="true"] .chevron {
  background: #fff;
  transform:  rotate(180deg);
}

.sublist {
  padding: 4px 0 6px 70px;
}

.sublink {
  display:         flex;
  align-items:     center;
  min-height:      44px;
  color:           var(--primary);
  font-size:       16px;
  text-decoration: none;
}

</style>
