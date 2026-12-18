<script setup lang="ts">
// Sección con el título a la izquierda y una lista de casos (filas numeradas, sin desplegarse) a la derecha.
// intro (línea sobre la lista), text (párrafos bajo el título) y accent son opcionales.
interface CasesContent {
  title:   string
  accent?: string // parte del título con degradado
  intro?:  string
  list:    string[]
  text?:   string[]
}

defineProps<{ id: string, content: CasesContent, plain?: boolean, reverse?: boolean, next?: string, prev?: string, tall?: boolean }>()

const { section, armed, revealed } = useReveal()
const number = (index: number) => String(index + 1).padStart(2, '0')
</script>

<template>
  <section :id="id" ref="section" class="cases-section" :class="{ armed, revealed, plain, reverse, tall }" :aria-label="content.title">
    <div class="intro">
      <h2 class="title font-size-text-1">{{ content.title }} <span v-if="content.accent" class="accent">{{ content.accent }}</span></h2>
      <span class="bar" aria-hidden="true" />
      <p v-for="(paragraph, index) in content.text" :key="index" class="text font-size-text-3">{{ paragraph }}</p>
    </div>

    <div class="cases">
      <p v-if="content.intro" class="lead font-size-text-3">{{ content.intro }}</p>

      <ul class="rows">
        <li v-for="(item, index) in content.list" :key="item" class="row" :style="{ '--i': index }">
          <span class="number">{{ number(index) }}</span>
          <span class="name">{{ item }}</span>
        </li>
      </ul>
    </div>
    <SpecialtyScrollArrow :next="next" :prev="prev" />
  </section>
</template>

<style scoped>
.cases-section {
  position:   relative;
  display:     grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap:         clamp(32px, 6vw, 96px);
  align-items: center;
  box-sizing:  border-box;
  min-height:  max(480px, 70dvh);
  padding:     clamp(48px, 7vw, 96px) clamp(24px, 6vw, 96px);
  overflow-x:  clip; /* que la entrada lateral no genere scroll horizontal */
  background:  var(--tone);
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
  display:       block;
  width:         28px;
  height:        2px;
  margin-bottom: 20px;
  background:    #8a5fb0;
}

.text { max-width: 420px; margin: 0; color: var(--primary); line-height: 1.7; text-align: justify; }
.text + .text { margin-top: 14px; }
.text:last-child { font-weight: 700; } /* el último párrafo, en negrita */

.lead { margin: 0 0 14px; color: var(--primary); line-height: 1.6; }

/* lista de casos (misma apariencia que las opciones del protocolo, pero sin desplegarse) */
.rows {
  margin:     0;
  padding:    0;
  list-style: none;
  border-top: 1px solid #e6e0ec;
}

.row {
  display:       flex;
  align-items:   center;
  gap:           14px;
  padding:       22px 4px;
  border-bottom: 1px solid #e6e0ec;
  color:         var(--primary);
}

.number { color: #a79bb8; font-family: 'Playfair Display', serif; font-size: 14px; }

.name {
  flex:        1;
  font-family: 'Playfair Display', serif;
  font-size:   clamp(18px, 1.8vw, 22px);
  font-weight: 600;
  line-height: 1.35;
}

/* aparición: el título entra desde la izquierda y los casos suben uno tras otro */
.armed:not(.revealed) .intro,
.armed:not(.revealed) .lead,
.armed:not(.revealed) .row { opacity: 0; }

.armed .intro,
.armed .lead,
.armed .row { transition: opacity .3s; }

.revealed .intro { animation: from-left 1s cubic-bezier(.22, 1, .36, 1) backwards; }
.revealed .lead  { animation: rise .7s cubic-bezier(.22, 1, .36, 1) .1s backwards; }
.revealed .row   { animation: rise .7s cubic-bezier(.22, 1, .36, 1) calc(.2s + var(--i) * .08s) backwards; }

@keyframes rise      { from { opacity: 0; transform: translateY(28px); } }
@keyframes from-left { from { opacity: 0; transform: translateX(-60px); } }

@media (max-width: 900px) {
  .cases-section { grid-template-columns: 1fr; gap: 32px; min-height: 0; padding: 40px 20px 48px; }

  .intro { text-align: center; }
  .title { font-size: clamp(30px, 8.5vw, 40px); }
  .bar   { margin: 0 auto 20px; }
  .text  { max-width: none; margin-left: auto; margin-right: auto; }

  .lead { text-align: center; }
}

/* alta: ocupa toda la pantalla bajo el header */
.cases-section.tall { min-height: max(520px, calc(100dvh - 143px)); }

.cases-section.plain {
  background: #fff;
}

/* invertida: el título y el párrafo a la derecha, la lista a la izquierda */
.cases-section.reverse { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); }
.cases-section.reverse .intro { grid-column: 2; grid-row: 1; }
.cases-section.reverse .cases { grid-column: 1; grid-row: 1; }
.revealed.reverse .intro { animation: from-right 1s cubic-bezier(.22, 1, .36, 1) backwards; }

@keyframes from-right { from { opacity: 0; transform: translateX(60px); } }

@media (max-width: 900px) {
  .cases-section.tall { min-height: 0; }
  .cases-section.reverse { grid-template-columns: 1fr; }
  .cases-section.reverse .intro,
  .cases-section.reverse .cases { grid-column: auto; grid-row: auto; }
}
</style>
