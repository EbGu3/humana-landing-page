<script setup lang="ts">
import type { AboutContent } from '~/data/about'

defineProps<{ content: AboutContent, reverse?: boolean, senary?: boolean, next?: string, prev?: string }>() // reverse: título a la izquierda y texto a la derecha; senary: fondo --senary

// Aparece cada vez que se llega a la sección y se reinicia cuando casi ya no se ve. Sin animación si el usuario la desactivó.
const section  = ref<HTMLElement>()
const armed    = ref(false)
const revealed = ref(false)

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  armed.value = true

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry) return

    if (entry.intersectionRatio >= 0.25)     revealed.value = true
    else if (entry.intersectionRatio < 0.15) revealed.value = false
  }, { threshold: [0, 0.05, 0.1, 0.15, 0.25] })

  observer.observe(section.value!)
  onUnmounted(() => observer.disconnect())
})
</script>

<template>
  <section ref="section" class="about" :class="{ armed, revealed, reverse, senary }">
    <div class="text font-size-text-3">
      <p v-for="(paragraph, index) in content.text" :key="index" :class="{ emphasis: content.text.length > 1 && index === content.text.length - 1 }">{{ paragraph }}</p>
    </div>

    <div class="heading">
      <component :is="reverse ? 'h2' : 'h1'" class="title font-size-text-1">{{ content.title }} <span class="accent">{{ content.accent }}</span></component>
      <span class="bar" aria-hidden="true" />
      <p v-if="content.subtitle" class="subtitle font-size-text-2">{{ content.subtitle }}</p>
    </div>
    <SpecialtyScrollArrow :next="next" :prev="prev" />
  </section>
</template>

<style scoped>
.about {
  position:              relative;
  display:               grid;
  flex:                  1 0 auto;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items:           center;
  gap:                   32px clamp(24px, 6vw, 96px);
  min-height:            max(520px, calc(100dvh - 143px)); /* llena la pantalla bajo el header */
  padding:               64px clamp(24px, 6vw, 96px);
  box-sizing:            border-box;
  overflow:              hidden;
  background:            var(--tone);
}

.text {
  display:        flex;
  flex-direction: column;
  gap:            1em;
  max-width:      460px;
  margin:         0 auto;
  color:          var(--primary);
  line-height:    1.6;
  text-align:     center;
}

.text p { margin: 0; }
/* con varios párrafos, el último va en negrita y color morado */
.text p.emphasis { font-size: 1.15em; font-weight: 700; color: var(--primary); }

/* variantes: fondo --senary y título a la izquierda con el texto a la derecha */
.senary { background: var(--senary); box-shadow: inset 0 14px 18px -12px rgba(0, 0, 0, .30); } /* sombra en el borde superior, que separa las dos secciones */
.reverse .heading { order: -1; align-items: flex-start; text-align: left; }
.reverse.revealed .heading > * { animation-name: from-left; }
.reverse.revealed .text        { animation-name: from-right; }

.heading { display: flex; flex-direction: column; align-items: flex-end; text-align: right; }

.title {
  margin:      0 0 16px;
  color:       var(--primary);
  font-family: 'Playfair Display', serif;
  font-weight: 600;
  line-height: 1.2;
}

.accent {
  background:              linear-gradient(90deg, #8a5fb0, var(--secondary));
  background-clip:         text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.bar {
  width:         28px;
  height:        2px;
  margin-bottom: 16px;
  background:    #8a5fb0;
}

.subtitle { max-width: 460px; margin: 0; color: var(--primary); line-height: 1.5; }

/* aparición: el título entra desde la derecha y el texto desde la izquierda */
.armed:not(.revealed) .text,
.armed:not(.revealed) .heading > * { opacity: 0; }

/* al salir se desvanece en lugar de desaparecer de golpe */
.armed .text,
.armed .heading > * { transition: opacity .3s; }

.revealed .heading > * { animation: from-right .9s cubic-bezier(.22, 1, .36, 1) backwards; }
.revealed .text        { animation: from-left  .9s cubic-bezier(.22, 1, .36, 1) .2s backwards; }

.revealed .heading > :nth-child(2) { animation-delay: .08s; }
.revealed .heading > :nth-child(3) { animation-delay: .16s; }

@keyframes from-right { from { opacity: 0; transform: translateX(60px); } }
@keyframes from-left  { from { opacity: 0; transform: translateX(-60px); } }

@media (max-width: 900px) {
  /* en móvil: el título arriba, luego el subtítulo, la línea y el texto, todo centrado */
  .about {
    grid-template-columns: minmax(0, 1fr);
    align-content:         center;
    gap:                   24px;
    min-height:            calc(100svh - 89px);
    padding:               48px 20px;
    text-align:            center;
  }

  .heading  { display: contents; }
  .reverse .heading { order: 0; }
  .title    { order: 1; margin: 0; font-size: clamp(30px, 8.5vw, 40px); text-align: center; }
  .subtitle { order: 2; margin: 0 auto; text-align: center; }
  .bar      { order: 3; margin: 0 auto; justify-self: center; }
  .text     { order: 4; }
}
</style>
