<script setup lang="ts">
import { journey } from '~/data/journey'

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
  <section id="camino" ref="section" class="journey" :class="{ armed, revealed }" aria-label="El camino hacia tu bienestar">
    <div class="text font-size-text-2">
      <p v-for="(paragraph, index) in journey.text" :key="index">{{ paragraph }}</p>
    </div>

    <div class="heading">
      <h2 class="title font-size-text-1">El camino hacia tu <span class="accent">bienestar</span> comienza hoy</h2>
      <span class="bar" aria-hidden="true" />
      <p class="subtitle font-size-text-2">{{ journey.subtitle }}</p>
    </div>

    <a href="#testimonios" class="scroll" aria-label="Volver a la sección anterior">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
    </a>
  </section>
</template>

<style scoped>
.journey {
  position:              relative;
  display:               grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items:           center;
  gap:                   32px clamp(24px, 6vw, 96px);
  min-height:            max(520px, calc(100dvh - 143px)); /* misma altura que las demás secciones */
  padding:               64px clamp(24px, 6vw, 96px);
  box-sizing:            border-box;
  overflow:              hidden;
  background:            var(--tone);
}

.text {
  max-width:   460px;
  margin:      0 auto;
  color:       var(--primary);
  line-height: 1.6;
  text-align:  center;
}

.text { display: flex; flex-direction: column; gap: 1em; }
.text p { margin: 0; }
/* los dos primeros párrafos van más grandes y el último, en negrita */
.text p:nth-child(-n+2) { font-size: 1.2em; }
.text p:last-child      { font-size: 1.15em; font-weight: 700; }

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

/* flecha para bajar a la siguiente sección (igual que las demás) */
.scroll {
  position:        absolute;
  bottom:          24px;
  left:            50%;
  z-index:         2;
  translate:       -50% 0; /* centrada en la pantalla */
  display:         flex;
  align-items:     center;
  justify-content: center;
  width:           40px;
  height:          40px;
  border:          1.5px solid var(--secondary);
  border-radius:   50%;
  background:      var(--tone);
  color:           var(--secondary);
  transition:      background-color .2s, color .2s, opacity .3s;
}

.scroll:hover { background: var(--secondary); color: #fff; }

.scroll svg {
  width:           18px;
  height:          18px;
  fill:            none;
  stroke:          currentColor;
  stroke-width:    2;
  stroke-linecap:  round;
  stroke-linejoin: round;
}

/* aparición: el título entra desde la derecha y el texto desde la izquierda */
.armed:not(.revealed) .text,
.armed:not(.revealed) .heading > *,
.armed:not(.revealed) .scroll { opacity: 0; }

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
  .journey {
    grid-template-columns: minmax(0, 1fr);
    align-content:         center;
    gap:                   24px;
    min-height:            calc(100svh - 89px);
    padding:               48px 20px;
    text-align:            center;
  }

  /* orden: título, subtítulo, la línea y después los párrafos */
  .heading  { display: contents; }
  .title    { order: 1; text-align: center; margin: 0; font-size: clamp(30px, 8.5vw, 40px); }
  .subtitle { order: 2; margin: 0 auto; text-align: center; }
  .bar      { order: 3; margin: 0 auto; justify-self: center; }
  .text     { order: 4; }
  .scroll  { display: none; } /* en móvil no se muestra, igual que en las demás secciones */
}
</style>
