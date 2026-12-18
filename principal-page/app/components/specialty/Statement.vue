<script setup lang="ts">
// Sección centrada: título con degradado, línea y uno o más párrafos (fondo --tone).
interface StatementContent {
  title?:  string
  accent?: string   // parte del título con degradado
  text:    string[]
}

defineProps<{ id: string, content: StatementContent, next?: string, prev?: string, plain?: boolean, boldLast?: boolean }>()

const { section, armed, revealed } = useReveal()
</script>

<template>
  <section :id="id" ref="section" class="statement" :class="{ armed, revealed, plain, 'bold-last': boldLast }" :aria-label="content.title || content.accent">
    <h2 class="title font-size-text-1">{{ content.title }}{{ content.title && content.accent ? ' ' : '' }}<span v-if="content.accent" class="accent">{{ content.accent }}</span></h2>
    <span class="bar" aria-hidden="true" />
    <p v-for="(paragraph, index) in content.text" :key="index" class="text font-size-text-3">{{ paragraph }}</p>

    <SpecialtyScrollArrow :next="next" :prev="prev" />
  </section>
</template>

<style scoped>
.statement {
  position:        relative;
  display:         flex;
  flex-direction:  column;
  align-items:     center;
  justify-content: center;
  box-sizing:      border-box;
  min-height:      max(520px, calc(100dvh - 143px)); /* llena la pantalla bajo el header */
  padding:         clamp(48px, 7vw, 96px) clamp(20px, 6vw, 96px);
  background:      var(--tone);
  text-align:      center;
}

.statement.plain { background: #fff; }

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
  display:       block;
  width:         28px;
  height:        2px;
  margin-bottom: 24px;
  background:    #8a5fb0;
}

.text { max-width: 860px; margin: 0; color: var(--primary); line-height: 1.7; }
.text + .text { margin-top: 16px; }
.bold-last .text:last-of-type { font-weight: 700; } /* el último párrafo, en negrita */

@media (max-width: 900px) {
  .statement { min-height: 0; padding: 40px 20px 48px; }
  .title     { font-size: clamp(30px, 8.5vw, 40px); }
}

/* aparición: título, línea y párrafos suben uno tras otro */
.statement.armed:not(.revealed) > :not(.scroll) { opacity: 0; }
.statement.armed > :not(.scroll)                { transition: opacity .3s; }

.statement.revealed > :not(.scroll)   { animation: rise .8s cubic-bezier(.22, 1, .36, 1) backwards; }
.statement.revealed > :nth-child(2)   { animation-delay: .08s; }
.statement.revealed > :nth-child(3)   { animation-delay: .16s; }
.statement.revealed > :nth-child(4)   { animation-delay: .24s; }

@keyframes rise { from { opacity: 0; transform: translateY(28px); } }
</style>
