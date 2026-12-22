<script setup lang="ts">
import type { AccordionContent, AccordionOption, AccordionItem } from '~/data/epilepsy'

// Acordeón de opciones (se usa en "Protocolo de estudio" y en "Consejos para pacientes").
// `reverse` invierte el lado: el título a la derecha y las opciones a la izquierda.
const props = defineProps<{ id: string, content: AccordionContent, reverse?: boolean, tone?: boolean, tall?: boolean, next?: string, prev?: string }>()

const { section, armed, revealed } = useReveal()

// opción abierta (una sola a la vez); la primera empieza abierta
const open = ref<number | null>(0)

const toggle = (index: number) => { open.value = open.value === index ? null : index }
const number = (index: number) => String(index + 1).padStart(2, '0')

// títulos y párrafos de una opción (acepta `items` o el formato de un solo título y texto)
const itemsOf = (option: AccordionOption): AccordionItem[] =>
  option.items?.filter(Boolean) ?? (option.title ? [{ title: option.title, text: option.text ?? '' }] : [])

// una opción sin título ni párrafo no se abre (no lleva el "+")
const hasContent = (option: AccordionOption) => itemsOf(option).some(item => item.title || item.text)
</script>

<template>
  <section :id="id" ref="section" class="accordion" :class="{ reverse, tone, tall, armed, revealed }" :aria-label="content.title">
    <div class="intro">
      <p v-if="content.eyebrow" class="eyebrow font-size-text-2">{{ content.eyebrow }}</p>
      <h2 class="title font-size-text-1">{{ content.title }} <span v-if="content.accent" class="accent">{{ content.accent }}</span></h2>
      <span class="bar" aria-hidden="true" />
      <p v-if="content.text" class="text font-size-text-3">{{ content.text }}</p>
    </div>

    <ul class="options">
      <li v-for="(option, index) in content.options" :key="index" class="option" :class="{ open: open === index }" :style="{ '--i': index }">
        <h3 class="option-heading">
          <button
            type="button" class="trigger"
            :id="`${id}-opcion-${index}`" :aria-expanded="hasContent(option) ? open === index : undefined" :aria-controls="hasContent(option) ? `${id}-panel-${index}` : undefined"
            :disabled="!hasContent(option)"
            @click="toggle(index)"
          >
            <span class="number">{{ number(index) }}</span>
            <span class="name">{{ option.name }}</span>
            <span v-if="hasContent(option)" class="toggle" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M5 12h14" /><path class="vertical" d="M12 5v14" /></svg>
            </span>
          </button>
        </h3>

        <div v-if="hasContent(option)" :id="`${id}-panel-${index}`" class="panel" role="region" :aria-labelledby="`${id}-opcion-${index}`">
          <div class="panel-inner">
            <div v-for="(item, i) in itemsOf(option)" :key="i" class="item">
              <p v-if="item.title" class="item-title">{{ item.title }}</p>
              <p v-if="item.text" class="item-text font-size-text-3">{{ item.text }}</p>
            </div>
          </div>
        </div>
      </li>
    </ul>
    <SpecialtyScrollArrow :next="next" :prev="prev" />
  </section>
</template>

<style scoped>
.accordion {
  position:   relative;
  display:     grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap:         clamp(32px, 6vw, 96px);
  align-items: center;
  box-sizing:  border-box;
  min-height:  max(480px, 70dvh);
  padding:     clamp(48px, 7vw, 96px) clamp(24px, 6vw, 96px);
  background:  #fff;
}

.accordion { overflow-x: clip; } /* que la entrada lateral no genere scroll horizontal */

.accordion.tone { background: var(--tone); }
.accordion.tall { min-height: max(620px, calc(100dvh - 143px)); } /* ocupa toda la pantalla */

/* invertido: el título a la derecha y las opciones a la izquierda */
.accordion.reverse { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); }
.reverse .intro    { order: 2; }

/* texto pequeño sobre el título (igual que en las portadas) */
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

.text { max-width: 420px; margin: 0; color: var(--primary); line-height: 1.7; text-align: justify; } /* párrafo justificado */

/* lista de opciones */
.options {
  margin:     0;
  padding:    0;
  list-style: none;
  border-top: 1px solid #e6e0ec;
}

.option { border-bottom: 1px solid #e6e0ec; }

.option-heading { margin: 0; font: inherit; }

.trigger {
  display:     flex;
  align-items: center;
  gap:         14px;
  width:       100%;
  padding:     22px 4px;
  border:      0;
  background:  none;
  color:       var(--primary);
  cursor:      pointer;
  text-align:  left;
}

.number { color: #a79bb8; font-family: 'Playfair Display', serif; font-size: 14px; }

.name {
  flex:        1;
  font-family: 'Playfair Display', serif;
  font-size:   clamp(20px, 2vw, 24px);
  font-weight: 600;
}

.toggle {
  display:         flex;
  flex:            none;
  align-items:     center;
  justify-content: center;
  width:           30px;
  height:          30px;
  border-radius:   50%;
  background:      #ece5f3;
  color:           var(--primary);
  transition:      background-color .2s, color .2s;
}

.trigger:disabled { cursor: default; }

.trigger:hover .toggle { background: var(--primary); color: #fff; }

.toggle svg {
  width:           16px;
  height:          16px;
  fill:            none;
  stroke:          currentColor;
  stroke-width:    2;
  stroke-linecap:  round;
}

/* la raya vertical del "+" desaparece al abrir y queda el "−" */
.toggle .vertical { transition: opacity .2s; }
.open .toggle .vertical { opacity: 0; }

/* contenido que se despliega */
.panel {
  display:            grid;
  grid-template-rows: 0fr;
  transition:         grid-template-rows .3s ease;
}

.open .panel { grid-template-rows: 1fr; }

.panel-inner { overflow: hidden; padding: 0 46px 0 40px; }

.open .panel-inner { padding-bottom: 24px; }

.item + .item { margin-top: 18px; } /* separación entre varios títulos de una misma opción */

.item-title {
  margin:      0 0 8px;
  color:       var(--secondary);
  font-family: 'Playfair Display', serif;
  font-size:   18px;
  font-weight: 600;
}

.item-text { margin: 0; color: var(--primary); line-height: 1.7; white-space: pre-line; } /* respeta los saltos de línea (\n) del texto */

@media (prefers-reduced-motion: reduce) {
  .panel, .toggle .vertical { transition: none; }
}

@media (max-width: 900px) {
  .accordion, .accordion.reverse, .accordion.tall { grid-template-columns: 1fr; gap: 32px; min-height: 0; padding: 40px 20px 48px; }
  .reverse .intro { order: 0; } /* en móvil el título siempre va arriba */

  .intro  { text-align: center; }
  .eyebrow         { justify-content: center; margin: 0 0 12px; }
  .eyebrow::after  { width: 28px; height: 1px; background: currentColor; content: ''; }
  .title  { font-size: clamp(30px, 8.5vw, 40px); }
  .bar    { margin: 0 auto 20px; }
  .text   { max-width: none; margin: 0 auto; }

  .panel-inner { padding: 0 8px 0 36px; }
}

/* aparición: el título entra desde su lado y las opciones suben una tras otra */
.armed:not(.revealed) .intro,
.armed:not(.revealed) .option { opacity: 0; }

.armed .intro,
.armed .option { transition: opacity .3s; }

.revealed .intro         { animation: from-left 1s cubic-bezier(.22, 1, .36, 1) backwards; }
.revealed.reverse .intro { animation-name: from-right; }
.revealed .option        { animation: rise .7s cubic-bezier(.22, 1, .36, 1) calc(.15s + var(--i) * .07s) backwards; }

@keyframes rise       { from { opacity: 0; transform: translateY(28px); } }
@keyframes from-left  { from { opacity: 0; transform: translateX(-60px); } }
@keyframes from-right { from { opacity: 0; transform: translateX(60px); } }
</style>
