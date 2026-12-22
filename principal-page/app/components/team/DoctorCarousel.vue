<script setup lang="ts">
import { whatsappUrl } from '~/data/contact'
import { doctors, doctorName } from '~/data/doctors'

const SWIPE_DISTANCE = 50 // píxeles mínimos para contar como deslizamiento

const activeIndex  = ref(0)
const direction    = ref<'next' | 'prev'>('next')
const activeDoctor = computed(() => doctors[activeIndex.value]!)
const activeName   = computed(() => doctorName(activeDoctor.value))

const goTo = (index: number, to: 'next' | 'prev') => {
  direction.value   = to
  activeIndex.value = (index + doctors.length) % doctors.length // al final vuelve al inicio
}

const next     = () => goTo(activeIndex.value + 1, 'next')
const previous = () => goTo(activeIndex.value - 1, 'prev')
const select   = (index: number) => goTo(index, index > activeIndex.value ? 'next' : 'prev')

let start: { x: number, y: number } | null = null

const onPointerDown = (event: PointerEvent) => {
  start = { x: event.clientX, y: event.clientY }
}

const onPointerUp = (event: PointerEvent) => {
  if (!start) return

  const moveX = event.clientX - start.x
  const moveY = event.clientY - start.y
  start = null

  if (Math.abs(moveX) < SWIPE_DISTANCE || Math.abs(moveX) < Math.abs(moveY)) return

  // de derecha a izquierda = siguiente
  moveX < 0 ? next() : previous()
}
</script>

<template>
  <section
    id="equipo" class="team" aria-roledescription="carrusel" aria-label="Nuestros especialistas"
    @pointerdown="onPointerDown" @pointerup="onPointerUp" @pointercancel="start = null"
    @keydown.left="previous" @keydown.right="next"
  >
    <div class="heading">
      <p class="eyebrow font-size-text-2">Nuestro equipo</p>
      <h1 class="title font-size-text-1">Conoce a <span class="accent">nuestros especialistas</span></h1>
    </div>

    <div class="info" aria-live="polite">
      <Transition :name="direction" mode="out-in">
        <article :key="activeDoctor.id">
          <h2 class="name">{{ activeName }}</h2>
          <p class="description font-size-text-3">{{ activeDoctor.description }}</p>

          <ul class="specialties font-size-text-2" aria-label="Especialidades">
            <li v-for="specialty in activeDoctor.specialties" :key="specialty">{{ specialty }}</li>
          </ul>

          <div class="education">
            <strong class="font-size-text-3" style="margin-bottom: 1rem;border-bottom: thin solid;border-color: var(--tone)">Formación</strong>
            <ul>
              <li v-for="study in activeDoctor.education" :key="study.institution ?? study.degrees[0]">
                <span v-if="study.institution" class="institution">{{ study.institution }}</span>
                <span v-for="degree in study.degrees" :key="degree"> - {{ degree }}</span>
              </li>
            </ul>
          </div>
        </article>
      </Transition>
    </div>

    <div class="footer">
      <a :href="whatsappUrl" target="_blank" rel="noopener" class="book">Agendar cita</a>

      <div class="controls">
        <button type="button" class="arrow" aria-label="Doctor anterior" @click="previous">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
        </button>

        <button
          v-for="(doctor, index) in doctors" :key="doctor.id"
          type="button" class="dot" :class="{ active: index === activeIndex }"
          :aria-label="`Ver doctor ${index + 1}`" :aria-current="index === activeIndex"
          @click="select(index)"
        />

        <button type="button" class="arrow" aria-label="Doctor siguiente" @click="next">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
        </button>

        <span class="counter">{{ activeIndex + 1 }} de {{ doctors.length }}</span>
      </div>
    </div>

    <div class="media">
      <Transition name="fade" mode="out-in">
        <img
          v-if="activeDoctor.image" :key="activeDoctor.id"
          :src="activeDoctor.image" :alt="activeName" class="photo" draggable="false"
        >
      </Transition>
    </div>
  </section>
</template>

<style scoped>
.team {
  display:               grid;
  flex:                  1;
  grid-template-columns: 55% 45%;
  grid-template-rows:    1fr auto auto auto 1fr;
  min-height:            max(600px, calc(100dvh - 143px));
  overflow:              hidden;
  background:            linear-gradient(180deg, #fff 30%, #faf8f6); /* arranca igual que el header */
  touch-action:          pan-y; /* el scroll vertical sigue funcionando al deslizar */
}

.heading,
.info,
.footer {
  grid-column: 1;
  padding:     0 24px 0 clamp(24px, 6vw, 96px);
}

.heading { grid-row: 2; padding-top: 24px; }
.info    { grid-row: 3; min-height: 220px; }
.footer  { grid-row: 4; padding-bottom: 24px; }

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

.title,
.name {
  color:       var(--primary);
  font-family: 'Playfair Display', serif;
  font-weight: 600;
  line-height: 1.2;
}

.title  { margin: 0 0 20px; }
.accent {
  background:              linear-gradient(90deg, #8a5fb0, var(--secondary));
  background-clip:         text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.name   { margin: 0 0 12px; font-size: 28px; }

.specialties {
  display:    flex;
  flex-wrap:  wrap;
  gap:        8px;
  margin:     0 0 18px;
  padding:    0;
  list-style: none;
}

.specialties li {
  padding:       6px 14px;
  border:        1.5px solid var(--tertiary);
  border-radius: 999px;
  color:         var(--tertiary);
}

.description,
.education {
  max-width: 520px;
  margin:    0 0 18px;
  color:     #444;
}

.education strong {
  display: block;
  color:   var(--primary);
}

.education ul {
  margin:     0;
  padding:    0;
  list-style: none;
}

.education li { margin-bottom: 10px; }

.education li span { display: block; }

.education .institution {
  color:       var(--tertiary);
  font-weight: 600;
}

.book {
  display:         inline-flex;
  align-items:     center;
  min-height:      44px;
  padding:         0 26px;
  border-radius:   999px;
  background:      var(--secondary);
  color:           #fff;
  font-size:       13px;
  font-weight:     600;
  letter-spacing:  .06em;
  text-decoration: none;
  text-transform:  uppercase;
  transition:      transform .2s, background-color .2s;
}

.book:hover { background: var(--primary); transform: translateY(-2px); }

.controls {
  display:     flex;
  flex-wrap:   wrap;
  align-items: center;
  gap:         4px;
  margin-top:  32px;
}

.arrow,
.dot {
  display:         flex;
  align-items:     center;
  justify-content: center;
  height:          32px;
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

.dot { min-width: 24px; }

.dot::before {
  width:         8px;
  height:        8px;
  border-radius: 999px;
  background:    #c5bed3;
  content:       '';
  transition:    width .25s, background-color .25s;
}

.dot.active::before { width: 24px; background: var(--primary); }

.counter { margin-left: 8px; color: var(--primary); font-size: 13px; }

.media {
  position:     relative;
  grid-column:  2;
  grid-row:     1 / -1;
  align-self:   start;
  justify-self: end;
  /* mismo cuadro 3:4 para todos, sin pasar del alto de la pantalla (143px es el header) */
  width:        min(100%, calc((100dvh - 143px) * .75));
  aspect-ratio: 3 / 4;
  background:  /* se ve si el doctor no tiene foto */
    linear-gradient(180deg, #fff, transparent 45%),
    linear-gradient(135deg, #f7f4f9, #eef6fa);
  mask-image:  linear-gradient(to right, transparent, #000 35%);
}

.photo {
  position:        absolute;
  width:           100%;
  height:          100%;
  object-fit:      cover;
  object-position: top center;
  user-select:     none;
}

.next-enter-active, .next-leave-active,
.prev-enter-active, .prev-leave-active,
.fade-enter-active, .fade-leave-active { transition: opacity .25s, transform .25s; }

.next-enter-from, .prev-leave-to { opacity: 0; transform: translateX(40px); }
.next-leave-to, .prev-enter-from { opacity: 0; transform: translateX(-40px); }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 900px) {
  .team { display: none; } /* en móvil se usa DoctorList */
}

@media (prefers-reduced-motion: reduce) {
  .next-enter-active, .next-leave-active,
  .prev-enter-active, .prev-leave-active,
  .fade-enter-active, .fade-leave-active { transition: none; }
}
</style>
