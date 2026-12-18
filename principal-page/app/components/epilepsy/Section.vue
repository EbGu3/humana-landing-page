<script setup lang="ts">
import { epilepsy     } from '~/data/epilepsy'
import { whatsappUrl  } from '~/data/contact'
</script>

<template>
  <section id="epilepsia" class="epilepsy" aria-label="Epilepsia">
    <div class="content">
      <p class="eyebrow font-size-text-2">{{ epilepsy.eyebrow }}</p>
      <h1 class="title font-size-text-1">{{ epilepsy.title }} <span class="accent">{{ epilepsy.accent() }}</span></h1>

      <div class="actions">
        <a :href="whatsappUrl" target="_blank" rel="noopener" class="btn">{{ epilepsy.button }}</a>
      </div>
    </div>

    <div class="media media-desktop">
      <img v-if="epilepsy.image" :src="epilepsy.image" alt="Epilepsia" class="cover" draggable="false">
      <div v-else class="cover placeholder">[IMAGEN]</div>
    </div>
  </section>
</template>

<style scoped>
.epilepsy {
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

@media (max-width: 900px) {
  .epilepsy { min-height: calc(100svh - 89px); }

  .content       { flex: 1; align-items: center; justify-content: center; padding: 32px 20px 40px; text-align: center; }
  .media-desktop { display: none; } /* en móvil no se muestra la imagen */

  .eyebrow         { justify-content: center; margin: 0 0 12px; }
  .eyebrow::after  { width: 28px; height: 1px; background: currentColor; content: ''; }
  .title           { margin: 0 0 28px; font-size: clamp(30px, 8.5vw, 40px); }
  .accent          { display: block; } /* "desde hace 20 años" en su propia línea */

  .actions { flex-direction: column; width: 86%; max-width: 320px; }
  .btn     { justify-content: center; min-height: 52px; font-size: 15px; }
}
</style>
