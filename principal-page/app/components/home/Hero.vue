<script setup lang="ts">
import type { TypewriterSegment } from '~/composables/useTypewriter'
import { whatsappUrl            } from '~/data/contact'
import { yearsOfWork            } from '~/data/site'
import videoSrc                   from '~/assets/videos/demo3.mp4'

const showVideo   = ref(false)
const videoLoaded = ref(false)

onMounted(() => {
  showVideo.value = window.matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)').matches
})

const title: TypewriterSegment[] = [
  { text: 'Especialistas en\n' },
  { text: 'enfermedades neurológicas', class: 'accent' },
  { text: '\nde difícil control' }
]

const subTitle = () => `${yearsOfWork()} años · Brindando calidad de vida`

const { parts, isDone } = useTypewriter(title)
const fullTitle         = title.map(segment => segment.text).join('').replace(/\n/g, ' ')


</script>

<template>
  <section id="inicio" class="hero">
    <div class="content">
      <p class="eyebrow font-size-text-2">{{ subTitle() }}</p>

      <h1 class="title font-size-text-1">
        <span class="sr-only">{{ fullTitle }}</span>

        <span class="stack " aria-hidden="true">
          <span class="ghost">
            <template v-for="(segment, index) in title" :key="index"><span :class="segment.class">{{ segment.text }}</span></template>
          </span>
          <span class="live">
            <template v-for="(part, index) in parts" :key="index"><span :class="part.class">{{ part.text }}</span></template><span v-if="!isDone" class="cursor" />
          </span>
        </span>
      </h1>

      <div class="actions">
        <a :href="whatsappUrl" target="_blank" rel="noopener" class="btn btn-primary">Contáctanos</a>
        <NuxtLink to="/equipo" class="btn btn-outline">Nuestro equipo</NuxtLink>
      </div>
    </div>

    <a href="#especialidades" class="scroll" aria-label="Ver más">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
    </a>

    <div class="media" aria-hidden="true">
      <video
        v-if="showVideo"
        :src="videoSrc"
        class="video" :class="{ loaded: videoLoaded }"
        autoplay muted loop playsinline preload="auto"
        @loadeddata="videoLoaded = true"
      />
    </div>
  </section>
</template>

<style scoped>
.hero {
  position:    relative;
  display:     flex;
  align-items: stretch;
  flex:        1; /* ocupa todo el alto que deja el header */
  min-height:  480px;
  overflow:    hidden; /* evita scroll horizontal mientras entra el video */
  background:  #fff;
}

.content {
  position:        relative;
  z-index:         1;
  display:         flex;
  flex:            0 0 50%; /* hasta donde empieza el video, para que el texto nunca quede debajo de él */
  flex-direction:  column;
  justify-content: center;
  box-sizing:      border-box;
  padding:         48px clamp(24px, 4vw, 64px) 72px clamp(24px, 6vw, 96px);
}

.eyebrow {
  display:        flex;
  align-items:    center;
  gap:            12px;
  margin:         0 0 20px;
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
  margin:      0 0 32px;
  font-size:   clamp(26px, 3.1vw, 62px);
  color:       var(--primary);
  font-family: 'Playfair Display', serif;
  font-weight: 600;
  line-height: 1.2;
}

.title .accent {
  background:              linear-gradient(90deg, #8a5fb0, var(--secondary));
  background-clip:         text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  -webkit-box-decoration-break: clone;
  box-decoration-break:         clone; /* el degradado se repite en cada línea si el texto salta */
}

.stack { display: grid; }

.ghost,
.live {
  grid-area:   1 / 1;
  white-space: pre-line;
}

.ghost { visibility: hidden; }

.cursor {
  display:        inline-block;
  width:          2px;
  height:         .95em;
  margin-left:    3px;
  vertical-align: text-bottom;
  background:     var(--primary);
  animation:      blink 1s steps(1) infinite;
}

@keyframes blink { 50% { opacity: 0; } }

.actions {
  display:   flex;
  flex-wrap: wrap;
  gap:       14px;
}

.btn {
  display:         inline-flex;
  align-items:     center;
  min-height:      44px;
  box-sizing:      border-box;
  padding:         0 26px;
  border:          1.5px solid var(--secondary);
  border-radius:   999px;
  font-size:       13px;
  font-weight:     600;
  letter-spacing:  .06em;
  text-decoration: none;
  text-transform:  uppercase;
  transition:      transform .2s, background-color .2s, color .2s;
}

.btn:hover { transform: translateY(-2px); }

.btn-primary         { background: var(--primary); color: #fff; }
.btn-primary:hover   { background: var(--secondary); border-color: var(--secondary); }
.btn-outline         { background: #fff; color: var(--secondary); }
.btn-outline:hover   { background: var(--secondary); color: #fff; }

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
  background:      #fff; /* se lee bien tanto sobre el fondo blanco como sobre el video */
  color:           var(--secondary);
  transition:      background-color .2s, color .2s;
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

.media {
  position:   absolute;
  top:        0;
  right:      0;
  bottom:     0;
  width:      50%;
  background: linear-gradient(135deg, var(--quinary), #dcecf6); /* se ve mientras carga el video */
  clip-path:  polygon(14% 0, 100% 0, 100% 100%, 0 100%);
  animation:  slide-in 1.1s cubic-bezier(.22, 1, .36, 1) both;
}

.video {
  width:      100%;
  height:     100%;
  object-fit: cover;
  opacity:    0;
  transition: opacity .6s;
}

.video.loaded { opacity: 1; }

@keyframes slide-in {
  from { transform: translateX(100%); }
  to   { transform: translateX(0); }
}

.sr-only {
  position: absolute;
  width:    1px;
  height:   1px;
  margin:   -1px;
  padding:  0;
  border:   0;
  overflow: hidden;
  clip:     rect(0 0 0 0);
  white-space: nowrap;
}

@media (max-width: 900px) {
  .hero    { flex-direction: column; min-height: 0; }
  .content { flex: 1; align-items: center; padding: 32px 20px 48px; text-align: center; }
  .media   { display: none; }
  .scroll  { display: none; }

  .eyebrow { justify-content: center; }
  .eyebrow::after {
    width:      28px;
    height:     1px;
    background: currentColor;
    content:    '';
  }

  .title   { margin-bottom: 28px; font-size: clamp(36px, 10.5vw, 52px); } /* más grande que font-size-text-1 en móvil */

  .actions { flex-direction: column; width: 86%; max-width: 320px; }
  .btn     { justify-content: center; min-height: 52px; font-size: 15px; }
  .btn-primary       { border-color: var(--primary); background: var(--primary); }
  .btn-primary:hover { border-color: var(--secondary); background: var(--secondary); }
  .btn-outline       { border-color: #8fb8d4; }
}

@media (prefers-reduced-motion: reduce) {
  .media  { animation: none; }
  .cursor { animation: none; }
}
</style>
