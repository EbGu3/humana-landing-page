<script setup lang="ts">
import { whatsappUrl } from '~/data/contact'

// Portada de una especialidad: eyebrow, título con parte en degradado, botón a WhatsApp e imagen a la derecha.
// `next` es el ancla de la sección siguiente (la flecha de abajo); sin ella no se muestra la flecha.
interface HeroContent {
  eyebrow: string
  title:   string
  accent?: string
  button:  string
  image?:  string // sin imagen se ve un recuadro "[IMAGEN]"
}

defineProps<{ id: string, content: HeroContent, next?: string }>()

const { section, armed, revealed } = useReveal()
</script>

<template>
  <section :id="id" ref="section" class="hero" :class="{ armed, revealed }" :aria-label="content.eyebrow">
    <div class="content">
      <p class="eyebrow font-size-text-2">{{ content.eyebrow }}</p>
      <h1 class="title font-size-text-1">{{ content.title }} <span v-if="content.accent" class="accent">{{ content.accent }}</span></h1>

      <div class="actions">
        <a :href="whatsappUrl" target="_blank" rel="noopener" class="btn">{{ content.button }}</a>
      </div>
    </div>

    <a v-if="next" :href="next" class="scroll" aria-label="Ver más">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
    </a>

    <div class="media media-desktop">
      <img v-if="content.image" :src="content.image" :alt="content.eyebrow" class="cover" draggable="false">
      <div v-else class="cover placeholder">[IMAGEN]</div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position:    relative;
  display:     flex;
  align-items: stretch;
  flex:        1;
  min-height:  max(520px, calc(100dvh - 143px)); /* llena la pantalla bajo el header */
  overflow:    hidden;
  background:  #fff;
}

.content {
  display:         flex;
  flex:            0 0 55%;
  flex-direction:  column;
  justify-content: center;
  box-sizing:      border-box;
  padding:         48px 24px 48px clamp(24px, 6vw, 96px);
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
  max-width:   680px;
  margin:      0 0 32px;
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

/* mismo botón que "Contáctanos" del inicio */
.actions { display: flex; flex-wrap: wrap; gap: 14px; }

.btn {
  display:         inline-flex;
  align-items:     center;
  min-height:      44px;
  box-sizing:      border-box;
  padding:         0 26px;
  border:          1.5px solid var(--primary);
  border-radius:   999px;
  background:      var(--primary);
  color:           #fff;
  font-size:       13px;
  font-weight:     600;
  letter-spacing:  .06em;
  text-decoration: none;
  text-transform:  uppercase;
  transition:      transform .2s, background-color .2s, border-color .2s;
}

.btn:hover { border-color: var(--secondary); background: var(--secondary); transform: translateY(-2px); }

/* imagen a la derecha, a todo el alto de la sección */
.media-desktop {
  position:   relative;
  flex:       1;
  background: linear-gradient(135deg, #f7f4f9, #eef6fa); /* se ve si no hay imagen */
  /* la imagen se desvanece suavemente hacia el texto (borde izquierdo) */
  mask-image: linear-gradient(to right, transparent 0%, rgba(0, 0, 0, .35) 18%, #000 48%);
}

.cover {
  position:        absolute;
  width:           100%;
  height:          100%;
  object-fit:      cover;
  object-position: center;
  user-select:     none;
}

.placeholder {
  display:         flex;
  align-items:     center;
  justify-content: center;
  color:           var(--primary);
}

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
  background:      #fff;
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

@media (max-width: 900px) {
  .hero { min-height: calc(100svh - 89px); }

  .content       { flex: 1; align-items: center; justify-content: center; padding: 32px 20px 40px; text-align: center; }
  .media-desktop { display: none; } /* en móvil no se muestra la imagen */
  .scroll        { display: none; }

  .eyebrow         { justify-content: center; margin: 0 0 12px; }
  .eyebrow::after  { width: 28px; height: 1px; background: currentColor; content: ''; }
  .title           { margin: 0 0 28px; font-size: clamp(30px, 8.5vw, 40px); }
  .accent          { display: block; } /* "desde hace 20 años" en su propia línea */

  .actions { flex-direction: column; width: 86%; max-width: 320px; }
  .btn     { justify-content: center; min-height: 52px; font-size: 15px; }
}

/* aparición: los textos suben uno tras otro y la imagen entra desde la derecha */
.armed:not(.revealed) .content > *,
.armed:not(.revealed) .media-desktop { opacity: 0; }

.armed .content > *,
.armed .media-desktop { transition: opacity .3s; }

.revealed .content > *      { animation: rise .8s cubic-bezier(.22, 1, .36, 1) backwards; }
.revealed .content > :nth-child(2) { animation-delay: .1s; }
.revealed .content > :nth-child(3) { animation-delay: .2s; }
.revealed .media-desktop    { animation: from-right 1s cubic-bezier(.22, 1, .36, 1) .1s backwards; }

@keyframes rise       { from { opacity: 0; transform: translateY(28px); } }
@keyframes from-left  { from { opacity: 0; transform: translateX(-60px); } }
@keyframes from-right { from { opacity: 0; transform: translateX(60px); } }
</style>
