<script setup lang="ts">
import { testimonials } from '~/data/testimonials'

const { activeIndex, direction, next, previous, select, onPointerDown, onPointerUp, onPointerCancel } = useCarousel(testimonials.length)
const active = computed(() => testimonials[activeIndex.value]!)

// ───────── móvil: tira de tarjetas que se desliza con el dedo ─────────
const track = ref<HTMLElement>()

// distancia entre el inicio de una tarjeta y el de la siguiente
const slideStep = () => {
  const [first, second] = Array.from(track.value?.children ?? []) as HTMLElement[]
  return first ? (second ? second.offsetLeft - first.offsetLeft : first.offsetWidth) : 1
}

const onTrackScroll = () => {
  if (!track.value) return

  const index = Math.round(track.value.scrollLeft / slideStep())
  activeIndex.value = Math.min(Math.max(index, 0), testimonials.length - 1)
}

const scrollToSlide = (index: number) => track.value?.scrollTo({ left: index * slideStep(), behavior: 'smooth' })

// ───────── aparición ─────────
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
  <section
    id="testimonios" ref="section" class="testimonials" :class="{ armed, revealed }" aria-roledescription="carrusel" aria-label="Testimonio de pacientes"
    @keydown.left="previous" @keydown.right="next"
  >
    <div class="content">
      <p class="eyebrow font-size-text-2">Testimonios</p>
      <h2 class="title font-size-text-1">Testimonio del <span class="accent">paciente</span></h2>
      <span class="bar" aria-hidden="true" />

      <div class="controls">
        <button type="button" class="arrow" aria-label="Testimonio anterior" @click="previous">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
        </button>

        <button
          v-for="(item, index) in testimonials" :key="item.id"
          type="button" class="dot" :class="{ active: index === activeIndex }"
          :aria-label="`Ver testimonio ${index + 1}`" :aria-current="index === activeIndex"
          @click="select(index)"
        />

        <button type="button" class="arrow" aria-label="Testimonio siguiente" @click="next">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
        </button>

        <span class="counter">{{ activeIndex + 1 }} de {{ testimonials.length }}</span>
      </div>

    </div>

    <!-- escritorio: un testimonio a la vez -->
    <div class="player" aria-live="polite" @pointerdown="onPointerDown" @pointerup="onPointerUp" @pointercancel="onPointerCancel">
      <Transition :name="direction" mode="out-in">
        <HomeTestimonialCard :key="active.id" :item="active" />
      </Transition>
    </div>

    <!-- móvil: todos en una tira que se desliza -->
    <div ref="track" class="track" @scroll.passive="onTrackScroll">
      <HomeTestimonialCard
        v-for="(item, index) in testimonials" :key="item.id"
        :item="item" :active="index === activeIndex" class="slide"
      />
    </div>

    <div class="mobile-nav">
      <p class="hint">Desliza para ver el siguiente testimonio</p>

      <div class="dots">
        <button
          v-for="(item, index) in testimonials" :key="item.id"
          type="button" class="dot" :class="{ active: index === activeIndex }"
          :aria-label="`Ver testimonio ${index + 1}`" :aria-current="index === activeIndex"
          @click="scrollToSlide(index)"
        />
      </div>
    </div>
    <a href="#contacto" class="scroll" aria-label="Ver más">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
    </a>
  </section>
</template>

<style scoped>
.testimonials {
  position:              relative;
  display:               grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  align-items:           center;
  gap:                   32px clamp(24px, 6vw, 96px);
  min-height:            max(520px, calc(100dvh - 143px)); /* misma altura que Especialidades: llena la pantalla bajo el header */
  padding:               64px clamp(24px, 6vw, 96px);
  box-sizing:            border-box;
  overflow:              hidden;
  background:            #fff;
  touch-action:          pan-y; /* el scroll vertical sigue funcionando al deslizar */
}

.content { display: flex; flex-direction: column; align-items: flex-start; }

.eyebrow {
  display:        flex;
  align-items:    center;
  gap:            12px;
  margin:         0 0 12px;
  color:          var(--secondary);
  font-weight:    600;
  letter-spacing: .18em;
  text-transform: uppercase;
}

.eyebrow::before {
  width:      28px;
  height:     1px;
  background: currentColor;
  content:    '';
}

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
  width:         48px;
  height:        2px;
  margin-bottom: 28px;
  background:    #8a5fb0;
}

.controls {
  display:     flex;
  flex-wrap:   wrap;
  align-items: center;
  gap:         4px;
}

.arrow,
.dot {
  display:         flex;
  align-items:     center;
  justify-content: center;
  padding:         0;
  border:          0;
  background:      none;
  color:           var(--primary);
  cursor:          pointer;
}

.arrow {
  width:         40px;
  height:        40px;
  border:        1px solid var(--primary);
  border-radius: 50%;
  transition:    background-color .2s, color .2s;
}

.arrow:hover { background: var(--primary); color: #fff; }

.arrow svg {
  width:           18px;
  height:          18px;
  fill:            none;
  stroke:          currentColor;
  stroke-width:    2;
  stroke-linecap:  round;
  stroke-linejoin: round;
}

.dot { height: 32px; min-width: 16px; }

.dot::before {
  width:         8px;
  height:        8px;
  border-radius: 999px;
  background:    #c5bed3;
  content:       '';
  transition:    width .25s, background-color .25s;
}

.dot.active::before { width: 24px; background: #8a5fb0; }

.counter { margin-left: 12px; color: var(--primary); font-size: 13px; font-weight: 600; }

/* ───────── escritorio ───────── */
.player { --card-max: 560px; --card-ratio: 4 / 3; display: flex; justify-content: center; }

.track,
.mobile-nav { display: none; }

.next-enter-active, .next-leave-active,
.prev-enter-active, .prev-leave-active { transition: opacity .25s, transform .25s; }

.next-enter-from, .prev-leave-to { opacity: 0; transform: translateX(40px); }
.next-leave-to, .prev-enter-from { opacity: 0; transform: translateX(-40px); }

/* aparición: el texto sube escalonado y el video entra desde la derecha */
.armed:not(.revealed) .content > *,
.armed:not(.revealed) .player,
.armed:not(.revealed) .track,
.armed:not(.revealed) .mobile-nav { opacity: 0; }

/* la flecha de bajar también aparece y se desvanece con la sección */
.armed:not(.revealed) .scroll { opacity: 0; }

/* al salir se desvanece en lugar de desaparecer de golpe */
.armed .content > *,
.armed .player,
.armed .track,
.armed .mobile-nav { transition: opacity .3s; }

.revealed .content > * { animation: rise .8s cubic-bezier(.22, 1, .36, 1) backwards; }
.revealed .player      { animation: enter .9s cubic-bezier(.22, 1, .36, 1) .15s backwards; }
.revealed .track       { animation: enter .9s cubic-bezier(.22, 1, .36, 1) .15s backwards; }
.revealed .mobile-nav  { animation: rise .8s cubic-bezier(.22, 1, .36, 1) .3s backwards; }

.revealed .content > :nth-child(2) { animation-delay: .08s; }
.revealed .content > :nth-child(3) { animation-delay: .16s; }
.revealed .content > :nth-child(4) { animation-delay: .24s; }

@keyframes rise {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: none; }
}

@keyframes enter {
  from { opacity: 0; transform: translateX(60px); }
  to   { opacity: 1; transform: none; }
}

/* flecha para bajar a la siguiente sección (igual que la del inicio) */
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
  background:      #fff;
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

/* ───────── móvil ───────── */
@media (max-width: 900px) {
  .scroll { display: none; } /* en móvil no se muestra, igual que en el inicio */
  .testimonials {
    grid-template-columns: minmax(0, 1fr);
    align-content:         center;
    gap:                   20px;
    min-height:            calc(100svh - 89px);
    padding:               32px 0 28px;
    text-align:            center;
  }

  .content  { align-items: center; padding: 0 20px; }
  .bar,
  .controls,
  .player   { display: none; }

  .eyebrow         { margin: 0 0 8px; }
  .eyebrow::after  { width: 28px; height: 1px; background: currentColor; content: ''; }
  .title           { margin: 0; font-size: clamp(30px, 8.5vw, 40px); }
  .accent          { display: block; } /* "pacientes" en su propia línea */

  /* tira de tarjetas: una por pantalla, se pasa deslizando */
  .track {
    --card-height:  clamp(300px, calc(100svh - 89px - 340px), 540px); /* el video llena el alto disponible */
    --info-align:   flex-start;
    --info-text:    left;

    display:                 flex;
    padding:                 0;
    overflow-x:              auto;
    scroll-snap-type:        x mandatory;
    scrollbar-width:         none;
    -webkit-overflow-scrolling: touch;
  }

  .track::-webkit-scrollbar { display: none; }

  .slide { flex: 0 0 100%; box-sizing: border-box; padding: 0 20px; scroll-snap-align: start; scroll-snap-stop: always; } /* una sola a la vez: no se salta ninguna al deslizar fuerte */

  .mobile-nav { display: flex; flex-direction: column; align-items: center; gap: 2px; }
  .hint       { margin: 0; color: var(--primary); font-size: 13px; }
  .dots       { display: flex; align-items: center; }
}

@media (prefers-reduced-motion: reduce) {
  .next-enter-active, .next-leave-active,
  .prev-enter-active, .prev-leave-active { transition: none; }
}
</style>
