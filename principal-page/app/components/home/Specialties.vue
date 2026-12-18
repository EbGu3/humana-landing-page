<script setup lang="ts">
import { tabs } from '~/data/menus'

const specialties = tabs.find(tab => tab.label === 'Especialidades')!.items

const { activeIndex, direction, next, previous, select, onPointerDown, onPointerUp, onPointerCancel } = useCarousel(specialties.length)
const active = computed(() => specialties[activeIndex.value]!)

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
    id="especialidades" ref="section" class="specialties" :class="{ armed, revealed }" aria-roledescription="carrusel" aria-label="Nuestras especialidades"
    @pointerdown="onPointerDown" @pointerup="onPointerUp" @pointercancel="onPointerCancel"
    @keydown.left="previous" @keydown.right="next"
  >
    <div class="content">
      <p class="eyebrow font-size-text-2">Especialidades</p>
      <h2 class="title font-size-text-1">Nuestras <span class="accent">especialidades</span></h2>
      <span class="bar" aria-hidden="true" />

      <div class="info" aria-live="polite">
        <Transition :name="direction" mode="out-in">
          <div :key="active.id">
            <h3 class="name">{{ active.label }}</h3>
            <p class="detail font-size-text-2">{{ active.detail }}</p>
          </div>
        </Transition>
      </div>

      <NuxtLink :to="active.link ?? '#'" class="more">Más información</NuxtLink>

      <div class="controls">
        <button type="button" class="arrow" aria-label="Especialidad anterior" @click="previous">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
        </button>

        <button
          v-for="(item, index) in specialties" :key="item.id"
          type="button" class="dot" :class="{ active: index === activeIndex }"
          :aria-label="`Ver ${item.label}`" :aria-current="index === activeIndex"
          @click="select(index)"
        />

        <button type="button" class="arrow" aria-label="Especialidad siguiente" @click="next">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
        </button>

        <span class="counter">{{ activeIndex + 1 }} de {{ specialties.length }}</span>
      </div>

    </div>

    <div class="media">
      <Transition name="fade" mode="out-in">
        <img :key="active.id" :src="active.image" :alt="active.label" class="photo" draggable="false">
      </Transition>
    </div>
    <a href="#testimonios" class="scroll" aria-label="Ver más">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
    </a>
  </section>
</template>

<style scoped>
.specialties {
  position:     relative;
  display:      flex;
  align-items:  stretch;
  min-height:   max(520px, calc(100dvh - 143px)); /* llena la pantalla bajo el header, así al bajar no se ve el inicio */
  overflow:     hidden;
  background:   #fff;
  touch-action: pan-y; /* el scroll vertical sigue funcionando al deslizar */
}

.content {
  position:        relative;
  z-index:         1;
  display:         flex;
  flex:            0 0 50%;
  margin-left:     auto; /* el texto va a la derecha, la foto a la izquierda */
  flex-direction:  column;
  align-items:     flex-start;
  justify-content: center;
  box-sizing:      border-box;
  padding:         64px clamp(24px, 6vw, 96px) 64px clamp(24px, 4vw, 64px);
}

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

.title  { margin: 0 0 16px; }
.accent {
  background:              linear-gradient(90deg, #8a5fb0, var(--secondary));
  background-clip:         text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.bar {
  width:         28px;
  height:        2px;
  margin-bottom: 20px;
  background:    #8a5fb0;
}

.info { min-height: 120px; } /* reserva el alto para que los controles no salten al cambiar de especialidad */

.name {
  margin:    0 0 12px;
  font-size: 28px;
}

.detail {
  max-width:   460px;
  margin:      0 0 24px;
  color:       #3d3a4a;
  line-height: 1.5;
}

.more {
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

.more:hover { background: var(--primary); transform: translateY(-2px); }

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

.dot.active::before { width: 24px; background: #8a5fb0; }

.counter { margin-left: 8px; color: var(--primary); font-size: 13px; }

.media {
  position:   absolute;
  top:        0;
  bottom:     0;
  left:       0;
  width:      52%;
  background: linear-gradient(135deg, var(--quinary), #dcecf6); /* se ve mientras carga la foto */
  mask-image: linear-gradient(to left, transparent, #000 65%);
}

.photo {
  position:    absolute;
  inset:       0; /* pegada al contenedor aunque el texto esté centrado */
  width:       100%;
  height:      100%;
  object-fit:  cover;
  user-select: none;
}

.next-enter-active, .next-leave-active,
.prev-enter-active, .prev-leave-active,
.fade-enter-active, .fade-leave-active { transition: opacity .25s, transform .25s; }

.next-enter-from, .prev-leave-to { opacity: 0; transform: translateX(40px); }
.next-leave-to, .prev-enter-from { opacity: 0; transform: translateX(-40px); }
.fade-enter-from, .fade-leave-to { opacity: 0; }

/* aparición: el texto sube escalonado y la foto entra desde la izquierda */
.armed:not(.revealed) .content > *,
.armed:not(.revealed) .media { opacity: 0; }

/* la flecha de bajar también aparece y se desvanece con la sección */
.armed:not(.revealed) .scroll { opacity: 0; }

/* al salir se desvanece en lugar de desaparecer de golpe */
.armed .content > *,
.armed .media { transition: opacity .3s; }
.armed .more  { transition: opacity .3s, transform .2s, background-color .2s; }

.revealed .content > * { animation: rise .8s cubic-bezier(.22, 1, .36, 1) backwards; }
.revealed .media       { animation: enter .9s cubic-bezier(.22, 1, .36, 1) .15s backwards; }

.revealed .content > :nth-child(2) { animation-delay: .08s; }
.revealed .content > :nth-child(3) { animation-delay: .16s; }
.revealed .content > :nth-child(4) { animation-delay: .24s; }
.revealed .content > :nth-child(5) { animation-delay: .32s; }
.revealed .content > :nth-child(6) { animation-delay: .40s; }

@keyframes rise {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: none; }
}

@keyframes enter {
  from { opacity: 0; transform: translateX(-60px); }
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

@media (max-width: 900px) {
  .scroll { display: none; } /* en móvil no se muestra, igual que en el inicio */
  /* ocupa toda la pantalla bajo el header: título arriba, el botón abajo; sin foto en móvil */
  .specialties {
    flex-direction: column;
    min-height:     calc(100svh - 89px);
    padding:        32px 20px 28px;
    box-sizing:     border-box;
    text-align:     center;
  }

  /* los hijos del contenido se acomodan directo en la columna para poder poner la foto en medio */
  .content { display: contents; }

  .eyebrow { order: 1; justify-content: center; margin: 0 0 8px; }
  .bar { display: none; }
  .eyebrow::after { width: 28px; height: 1px; background: currentColor; content: ''; } /* línea a ambos lados, como en Testimonios */
  .title   { order: 2; margin: 0; font-size: clamp(30px, 8.5vw, 40px); }
  .accent { display: block; } /* "especialidades" en su propia línea */

  .media { display: none; }

  .info     { order: 4; min-height: 130px; margin-top: auto; }
  .detail   { margin: 0 auto 24px; } /* el texto centrado, no pegado a la izquierda */
  .controls { order: 5; justify-content: center; margin-top: 12px; }
  .counter  { flex-basis: 100%; margin: 4px 0 0; text-align: center; }

  .more {
    order:           6;
    justify-content: center;
    align-self:      stretch;
    margin-top:      auto;
    transform:       none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .next-enter-active, .next-leave-active,
  .prev-enter-active, .prev-leave-active,
  .fade-enter-active, .fade-leave-active { transition: none; }
}

/* tablet vertical: todo junto y centrado, sin huecos enormes entre el título y el botón */
@media (min-width: 601px) and (max-width: 900px) {
  .specialties { justify-content: center; }
  .info        { min-height: 140px; margin-top: 40px; }
  .more        { align-self: center; width: min(320px, 100%); margin-top: 40px; }
}
</style>
