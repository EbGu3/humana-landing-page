<script setup lang="ts">
import { candidates } from '~/data/psychosurgery'

const { section, armed, revealed } = useReveal()
const number = (index: number) => String(index + 1).padStart(2, '0')
</script>

<template>
  <section id="candidatos" ref="section" class="candidates" :class="{ armed, revealed }" aria-label="¿Quiénes pueden ser candidatos a psicocirugía?">
    <div class="intro">
      <h2 class="title font-size-text-1">{{ candidates.title }} <span class="accent">{{ candidates.accent }}</span></h2>
      <span class="bar" aria-hidden="true" />
      <p v-for="(paragraph, index) in candidates.text" :key="index" class="text font-size-text-3">{{ paragraph }}</p>
    </div>

    <div class="cases">
      <p class="lead font-size-text-3">{{ candidates.intro }}</p>

      <ul class="rows">
        <li v-for="(item, index) in candidates.list" :key="item" class="row" :style="{ '--i': index }">
          <span class="number">{{ number(index) }}</span>
          <span class="name">{{ item }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.candidates {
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
  .candidates { grid-template-columns: 1fr; gap: 32px; min-height: 0; padding: 40px 20px 48px; }

  .intro { text-align: center; }
  .title { font-size: clamp(30px, 8.5vw, 40px); }
  .bar   { margin: 0 auto 20px; }
  .text  { max-width: none; margin-left: auto; margin-right: auto; }

  .lead { text-align: center; }
}
</style>
