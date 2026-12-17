<script setup lang="ts">
import { knowledge, publications } from '~/data/knowledge'

const { activeIndex, direction, next, previous, select, onPointerDown, onPointerUp, onPointerCancel } = useCarousel(publications.length)

const active = computed(() => publications[activeIndex.value]!)
</script>

<template>
  <section
    id="conocimiento" class="knowledge" aria-roledescription="carrusel" aria-label="Investigación científica"
    @pointerdown="onPointerDown" @pointerup="onPointerUp" @pointercancel="onPointerCancel"
    @keydown.left="previous" @keydown.right="next"
  >
    <div class="heading">
      <p class="eyebrow font-size-text-2">{{ knowledge.eyebrow }}</p>
      <h1 class="title font-size-text-1">{{ knowledge.title }} <span class="accent">{{ knowledge.accent }}</span></h1>
    </div>

    <div class="info" aria-live="polite">
      <Transition :name="direction" mode="out-in">
        <h2 :key="active.id" class="name">{{ active.title }}</h2>
      </Transition>
    </div>

    <div class="footer">
      <a v-if="active.file" :href="active.file" target="_blank" rel="noopener" class="download">{{ knowledge.button }}</a>

      <div class="controls">
        <button type="button" class="arrow" aria-label="Anterior" @click="previous">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
        </button>

        <button
          v-for="(item, index) in publications" :key="item.id"
          type="button" class="dot" :class="{ active: index === activeIndex }"
          :aria-label="`Ver ${index + 1}`" :aria-current="index === activeIndex"
          @click="select(index)"
        />

        <button type="button" class="arrow" aria-label="Siguiente" @click="next">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
        </button>

        <span class="counter">{{ activeIndex + 1 }} de {{ publications.length }}</span>
      </div>
    </div>

    <div class="media">
      <Transition name="fade" mode="out-in">
        <img v-if="active.image" :key="active.id" :src="active.image" :alt="active.title" class="cover" draggable="false">
        <div v-else :key="active.id" class="cover placeholder">[IMAGEN]</div>
      </Transition>
    </div>
  </section>
</template>

<style scoped>
.knowledge {
  display:               grid;
  flex:                  1;
  grid-template-columns: 55% 45%;
  grid-template-rows:    1fr auto auto auto 1fr;
  min-height:            max(600px, calc(100dvh - 143px));
  overflow:              hidden;
  background:            linear-gradient(180deg, #fff 30%, #faf8f6);
  touch-action:          pan-y; /* el scroll vertical sigue funcionando al deslizar */
}

.heading,
.info,
.footer {
  grid-column: 1;
  padding:     0 24px 0 clamp(24px, 6vw, 96px);
}

.heading { grid-row: 2; padding-top: 24px; }
.info    { grid-row: 3; min-height: 90px; }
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
.accent { color: #8a5fb0; }
.name   { max-width: 560px; margin: 0 0 12px; font-size: 28px; }

.download {
  box-sizing:      border-box;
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

.download:hover { background: var(--primary); transform: translateY(-2px); }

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

/* imagen del archivo a la derecha, sin degradado */
.media {
  position:     relative;
  grid-column:  2;
  grid-row:     1 / -1;
  align-self:   start;
  justify-self: end;
  /* mismo cuadro 3:4 para todas, sin pasar del alto de la pantalla (143px es el header) */
  width:        min(100%, calc((100dvh - 143px) * .75));
  aspect-ratio: 3 / 4;
  background:   /* se ve si no hay imagen */
    linear-gradient(180deg, #fff, transparent 45%),
    linear-gradient(135deg, #f7f4f9, #eef6fa);
}

.cover {
  position:        absolute;
  width:           100%;
  height:          100%;
  object-fit:      cover;
  object-position: top center;
  user-select:     none;
}

.placeholder {
  display:         flex;
  align-items:     center;
  justify-content: center;
  color:           var(--primary);
}

.next-enter-active, .next-leave-active,
.prev-enter-active, .prev-leave-active,
.fade-enter-active, .fade-leave-active { transition: opacity .25s, transform .25s; }

.next-enter-from, .prev-leave-to { opacity: 0; transform: translateX(40px); }
.next-leave-to, .prev-enter-from { opacity: 0; transform: translateX(-40px); }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 900px) {
  /* en móvil: título, imagen, nombre del archivo, botón y controles en una sola columna */
  .knowledge {
    display:        flex;
    flex-direction: column;
    min-height:     calc(100svh - 89px);
    padding:        32px 20px;
  }

  .heading, .info, .footer { padding: 0; }
  .heading { order: 1; }
  .media   { order: 2; width: 100%; aspect-ratio: 4 / 3; margin: 8px 0 20px; }
  .info    { order: 3; min-height: 0; }
  .footer  { order: 4; margin-top: 12px; padding-bottom: 0; }

  .cover       { object-position: center; }
  .download    { justify-content: center; width: 100%; }
}

@media (prefers-reduced-motion: reduce) {
  .next-enter-active, .next-leave-active,
  .prev-enter-active, .prev-leave-active,
  .fade-enter-active, .fade-leave-active { transition: none; }
}
</style>
