<script setup lang="ts">
// Sección de una especialidad con imagen a la izquierda y texto centrado a la derecha.
// title/accent son opcionales; `boldLast` pone el último párrafo en negrita.
interface IntroContent {
  title?:  string
  accent?: string // parte del título con degradado
  subtitle?: string // frase destacada bajo el título (opcional)
  image?:  string // sin imagen se ve un recuadro "[IMAGEN]"
  text:    string[]
}

defineProps<{ id: string, content: IntroContent, boldLast?: boolean, tone?: boolean, label?: string, next?: string, prev?: string }>()

const { section, armed, revealed } = useReveal()
</script>

<template>
  <section :id="id" ref="section" class="intro" :class="{ armed, revealed, tone, 'bold-last': boldLast }" :aria-label="label || content.title || content.accent">
    <div class="media" aria-hidden="true">
      <img v-if="content.image" :src="content.image" alt="" class="cover" draggable="false">
      <div v-else class="cover placeholder">[IMAGEN]</div>
    </div>

    <div class="content">
      <template v-if="content.title || content.accent">
        <h2 class="title font-size-text-1">{{ content.title }}{{ content.title && content.accent ? ' ' : '' }}<span v-if="content.accent" class="accent">{{ content.accent }}</span></h2>
        <span class="bar" aria-hidden="true" />
      </template>

      <p v-if="content.subtitle" class="subtitle">{{ content.subtitle }}</p>

      <p v-for="(paragraph, index) in content.text" :key="index" class="text font-size-text-2">{{ paragraph }}</p>
    </div>
    <SpecialtyScrollArrow :next="next" :prev="prev" />
  </section>
</template>

<style scoped>
.intro {
  position:   relative;
  display:               grid;
  grid-template-columns: 38% 62%;
  min-height:            max(520px, calc(100dvh - 143px)); /* llena la pantalla bajo el header */
  overflow:              hidden;
  background:            linear-gradient(180deg, #fff 30%, #faf8f6);
}

.intro.tone { background: var(--tone); } /* fondo --tone en lugar del degradado claro */

.content {
  display:         flex;
  flex-direction:  column;
  align-items:     center;
  justify-content: center;
  text-align:      center;
  box-sizing:      border-box;
  padding:         48px clamp(24px, 6vw, 96px) 48px clamp(32px, 6vw, 96px);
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
  width:         28px;
  height:        2px;
  margin-bottom: 20px;
  background:    #8a5fb0;
}

.subtitle {
  max-width:   640px;
  margin:      0 0 20px;
  color:       var(--secondary);
  font-family: 'Playfair Display', serif;
  font-size:   clamp(20px, 1.6vw, 26px);
  font-weight: 600;
  line-height: 1.4;
}

.text { max-width: 640px; margin: 0 0 16px; color: var(--primary); font-size: 1.2em; line-height: 1.7; }
.text:last-child { margin-bottom: 0; }
.bold-last .text:last-child { font-weight: 700; } /* el último párrafo, en negrita */

/* imagen a la izquierda, a todo el alto de la sección */
.media {
  position:   relative;
  background: linear-gradient(135deg, #f7f4f9, #eef6fa); /* se ve si no hay imagen */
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

/* aparición: la imagen entra desde la izquierda y los textos suben uno tras otro */
.armed:not(.revealed) .content > *,
.armed:not(.revealed) .media { opacity: 0; }

.armed .content > *,
.armed .media { transition: opacity .3s; }

.revealed .content > *             { animation: rise .8s cubic-bezier(.22, 1, .36, 1) .15s backwards; }
.revealed .media                   { animation: from-left 1s cubic-bezier(.22, 1, .36, 1) backwards; }

@keyframes rise       { from { opacity: 0; transform: translateY(28px); } }
@keyframes from-left  { from { opacity: 0; transform: translateX(-60px); } }

@media (max-width: 900px) {
  .intro   { grid-template-columns: 1fr; min-height: calc(100svh - 89px); }
  .content { align-items: center; justify-content: center; padding: 40px 20px 48px; text-align: center; }
  .media   { display: none; } /* en móvil no se muestra la imagen */

  .title   { font-size: clamp(30px, 8.5vw, 40px); }
}
</style>
