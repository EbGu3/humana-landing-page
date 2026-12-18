<script setup lang="ts">
// Flecha circular al final de una sección: baja a la siguiente (next) o, en la última, sube a la anterior (prev).
const props = defineProps<{ next?: string, prev?: string }>()
const target = computed(() => props.next || props.prev)
const up     = computed(() => !props.next)
</script>

<template>
  <a v-if="target" :href="target" class="scroll" :aria-label="up ? 'Volver a la sección anterior' : 'Ver más'">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path :d="up ? 'M12 19V5M6 11l6-6 6 6' : 'M12 5v14M6 13l6 6 6-6'" />
    </svg>
  </a>
</template>

<style scoped>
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

/* en móvil no se muestra, igual que en las demás secciones */
@media (max-width: 900px) {
  .scroll { display: none; }
}
</style>
