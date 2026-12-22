<script setup lang="ts">
import { knowledge, publications } from '~/data/knowledge'

// Carrusel de archivos/tratamientos. Sin props muestra la investigación científica (/conocimiento);
// con `content` e `items` se reutiliza en otras páginas. Los botones solo salen si `content` los trae.
interface CarouselItem { id: number, title: string, text?: string, file?: string, image?: string }
interface CarouselContent { eyebrow: string, title: string, accent?: string, button?: string, othersButton?: string, othersLink?: string }

const props = withDefaults(defineProps<{
  id?:      string
  content?: CarouselContent
  items?:   CarouselItem[]
  tag?:     'h1' | 'h2'
  nextId?:  string // sección a la que baja la flecha
  prevId?:  string // sección a la que sube la flecha (si no hay `nextId`)
}>(), { id: 'conocimiento', content: () => knowledge, items: () => publications, tag: 'h1', nextId: undefined, prevId: undefined })

const nameTag       = computed(() => props.tag === 'h1' ? 'h2' : 'h3')
const hasActions    = computed(() => Boolean(props.content.button || props.content.othersButton))

const { activeIndex, direction, next, previous, select, onPointerDown, onPointerUp, onPointerCancel } = useCarousel(props.items.length)

const active = computed(() => props.items[activeIndex.value]!)

// ───────── móvil: tira de tarjetas que se desliza con el dedo (igual que los testimonios) ─────────
const track = ref<HTMLElement>()

const isMobile = () => window.matchMedia('(max-width: 900px)').matches

// en móvil el deslizamiento lo hace la tira; el gesto del escritorio no debe cambiar el libro otra vez
const pointerDown   = (event: PointerEvent) => { if (!isMobile()) onPointerDown(event) }
const pointerUp     = (event: PointerEvent) => { if (!isMobile()) onPointerUp(event) }
const pointerCancel = () => { if (!isMobile()) onPointerCancel() }

// distancia entre el inicio de una tarjeta y el de la siguiente
const slideStep = () => {
  const [first, second] = Array.from(track.value?.children ?? []) as HTMLElement[]
  return first ? (second ? second.offsetLeft - first.offsetLeft : first.offsetWidth) : 1
}

const onTrackScroll = () => {
  if (!track.value) return

  const index = Math.round(track.value.scrollLeft / slideStep())
  activeIndex.value = Math.min(Math.max(index, 0), props.items.length - 1)
}

const scrollToSlide = (index: number) => track.value?.scrollTo({ left: index * slideStep(), behavior: 'smooth' })
</script>

<template>
  <section
    :id="id" class="knowledge" aria-roledescription="carrusel" :aria-label="[content.title, content.accent].filter(Boolean).join(' ')"
    @pointerdown="pointerDown" @pointerup="pointerUp" @pointercancel="pointerCancel"
    @keydown.left="previous" @keydown.right="next"
  >
    <div class="heading">
      <p class="eyebrow font-size-text-2">{{ content.eyebrow }}</p>
      <component :is="tag" class="title font-size-text-1">{{ content.title }} <span v-if="content.accent" class="accent">{{ content.accent }}</span></component>
    </div>

    <div class="info" aria-live="polite">
      <Transition :name="direction" mode="out-in">
        <div :key="active.id">
          <component :is="nameTag" class="name" :class="{ big: active.text }">{{ active.title }}</component>
          <p v-if="active.text" class="text font-size-text-2">{{ active.text }}</p>
        </div>
      </Transition>
    </div>

    <div class="footer">
      <div v-if="hasActions" class="actions">
        <a v-if="active.file && content.button" :href="active.file" target="_blank" rel="noopener" class="download">{{ content.button }}</a>
        <a v-if="content.othersButton" :href="content.othersLink || undefined" target="_blank" rel="noopener" class="others">{{ content.othersButton }}</a>
      </div>

      <div class="controls">
        <button type="button" class="arrow" aria-label="Anterior" @click="previous">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
        </button>

        <button
          v-for="(item, index) in items" :key="item.id"
          type="button" class="dot" :class="{ active: index === activeIndex }"
          :aria-label="`Ver ${index + 1}`" :aria-current="index === activeIndex"
          @click="select(index)"
        />

        <button type="button" class="arrow" aria-label="Siguiente" @click="next">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
        </button>

        <span class="counter">{{ activeIndex + 1 }} de {{ items.length }}</span>
      </div>
    </div>

    <div class="media">
      <Transition name="fade" mode="out-in">
        <img v-if="active.image" :key="active.id" :src="active.image" :alt="active.title" class="cover" draggable="false">
        <div v-else :key="active.id" class="cover placeholder">[IMAGEN]</div>
      </Transition>
    </div>

    <!-- móvil: todos en una tira que se desliza -->
    <div ref="track" class="track" @scroll.passive="onTrackScroll">
      <article v-for="item in items" :key="item.id" class="slide">
        <img v-if="item.image" :src="item.image" :alt="item.title" class="slide-cover" draggable="false">
        <div v-else class="slide-cover placeholder">[IMAGEN]</div>

        <component :is="nameTag" class="slide-name" :class="{ big: item.text }">{{ item.title }}</component>
        <p v-if="item.text" class="slide-text">{{ item.text }}</p>
        <div v-if="hasActions" class="actions">
          <a v-if="item.file && content.button" :href="item.file" target="_blank" rel="noopener" class="download">{{ content.button }}</a>
          <a v-if="content.othersButton" :href="content.othersLink || undefined" target="_blank" rel="noopener" class="others">{{ content.othersButton }}</a>
        </div>
      </article>
    </div>

    <div class="mobile-nav">
      <p class="hint">Desliza para ver el siguiente</p>

      <div class="dots">
        <button
          v-for="(item, index) in items" :key="item.id"
          type="button" class="dot" :class="{ active: index === activeIndex }"
          :aria-label="`Ver ${index + 1}`" :aria-current="index === activeIndex"
          @click="scrollToSlide(index)"
        />
      </div>
    </div>

    <SpecialtyScrollArrow :next="nextId" :prev="prevId" />
  </section>
</template>

<style scoped>
.knowledge {
  position:              relative;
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
.accent {
  background:              linear-gradient(90deg, #8a5fb0, var(--secondary));
  background-clip:         text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.name   { max-width: 560px; margin: 0 0 12px; font-size: 28px; }
.name.big { font-size: 40px; max-width: 640px; }
.text   { max-width: 640px; margin: 0; color: var(--primary); line-height: 1.7; text-align: justify; }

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

.actions { display: flex; flex-wrap: wrap; gap: 12px; }

/* botón morado de contorno, para otros artículos */
.others {
  box-sizing:      border-box;
  display:         inline-flex;
  align-items:     center;
  min-height:      44px;
  padding:         0 26px;
  border:          1.5px solid var(--primary);
  border-radius:   999px;
  color:           var(--primary);
  font-size:       13px;
  font-weight:     600;
  letter-spacing:  .06em;
  text-decoration: none;
  text-transform:  uppercase;
  transition:      transform .2s, background-color .2s, color .2s;
}

.others:hover { background: var(--primary); color: #fff; transform: translateY(-2px); }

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

/* la tira y su navegación solo existen en móvil */
.track, .mobile-nav { display: none; }

@media (max-width: 900px) {
  .knowledge {
    display:        flex;
    flex-direction: column;
    gap:            20px;
    justify-content: center;
    min-height:     calc(100svh - 89px);
    padding:        32px 0 28px;
    text-align:     center;
  }

  .info, .footer, .media { display: none; }

  .heading         { padding: 0 20px; }
  .eyebrow         { justify-content: center; margin: 0 0 8px; }
  .eyebrow::after  { width: 28px; height: 1px; background: currentColor; content: ''; }
  .title           { margin: 0; font-size: clamp(30px, 8.5vw, 40px); }
  .accent          { display: block; } /* "científica" en su propia línea */

  /* tira de tarjetas: una por pantalla, se pasa deslizando */
  .track {
    display:                    flex;
    overflow-x:                 auto;
    scroll-snap-type:           x mandatory;
    scrollbar-width:            none;
    -webkit-overflow-scrolling: touch;
  }

  .track::-webkit-scrollbar { display: none; }

  .slide {
    display:          flex;
    flex:             0 0 100%;
    flex-direction:   column;
    align-items:      flex-start;
    gap:              12px;
    box-sizing:       border-box;
    padding:          0 20px;
    text-align:       left;
    scroll-snap-align: start;
    scroll-snap-stop: always; /* una sola a la vez: no se salta ninguna al deslizar fuerte */
  }

  .slide-cover {
    width:         100%;
    height:        clamp(220px, calc(100svh - 89px - 450px), 480px); /* llena el alto disponible */
    border-radius: 16px;
    object-fit:    cover;
    user-select:   none;
    background:    linear-gradient(135deg, #f7f4f9, #eef6fa);
  }

  .slide-cover.placeholder { position: static; border: 2px dashed #c5bed3; box-sizing: border-box; }

  /* en móvil los botones van centrados, uno debajo del otro y del mismo ancho (igual que en el inicio) */
  .actions   { flex-direction: column; align-self: center; width: 86%; max-width: 320px; }
  .download,
  .others    { justify-content: center; min-height: 52px; font-size: 15px; }

  .slide-name {
    margin:      0;
    color:       var(--primary);
    font-family: 'Playfair Display', serif;
    font-size:   22px;
    font-weight: 600;
    line-height: 1.25;
  }

  .slide-name.big { font-size: 30px; }
  .slide-text { margin: 0; color: var(--primary); font-size: 16px; line-height: 1.6; text-align: justify; }

  .mobile-nav { display: flex; flex-direction: column; align-items: center; gap: 2px; }
  .hint       { margin: 0; color: var(--primary); font-size: 13px; }
  .dots       { display: flex; align-items: center; }
}

@media (prefers-reduced-motion: reduce) {
  .next-enter-active, .next-leave-active,
  .prev-enter-active, .prev-leave-active,
  .fade-enter-active, .fade-leave-active { transition: none; }
}
</style>
