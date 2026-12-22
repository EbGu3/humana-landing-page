<script setup lang="ts">
import type { Testimonial } from '~/data/testimonials'

const props = withDefaults(defineProps<{ item: Testimonial, active?: boolean }>(), { active: true })

const youtubeId = (url: string) =>
  url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/)?.[1]

const playing  = ref(false)
const hasVideo = computed(() => !!props.item.videoUrl)
const embedUrl = computed(() => {
  const id = youtubeId(props.item.videoUrl)
  return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` : ''
})
const isFile = computed(() => hasVideo.value && !youtubeId(props.item.videoUrl))

// Portada: la imagen `poster` si existe; si no, la miniatura de YouTube; si es un .mp4, su primer cuadro.
const thumbFallback = ref(false) // YouTube no siempre tiene la miniatura grande: entonces se usa la mediana
const thumb = computed(() => {
  if (props.item.poster) return props.item.poster

  const id = youtubeId(props.item.videoUrl)
  if (!id) return ''

  return `https://img.youtube.com/vi/${id}/${thumbFallback.value ? 'mqdefault' : 'maxresdefault'}.jpg`
})

// una miniatura "no disponible" de YouTube llega como imagen de 120 px de ancho: también cuenta como fallo
const onThumbLoad  = (event: Event) => { if ((event.target as HTMLImageElement).naturalWidth <= 120) thumbFallback.value = true }
const onThumbError = () => { thumbFallback.value = true }

const play = () => { if (hasVideo.value) playing.value = true }

// si el carrusel pasa a otro testimonio, este video se detiene
watch(() => props.active, (isActive) => { if (!isActive) playing.value = false })
</script>

<template>
  <figure class="figure">
    <div class="card">
      <img v-if="thumb" :src="thumb" alt="" class="thumb" draggable="false" @load="onThumbLoad" @error="onThumbError">
      <video v-else-if="isFile" :src="`${item.videoUrl}#t=0.1`" class="thumb" preload="metadata" muted playsinline aria-hidden="true" />

      <template v-if="playing">
        <iframe
          v-if="embedUrl" :src="embedUrl" class="video" title="Video del paciente"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen
        />
        <video v-else :src="item.videoUrl" class="video" controls autoplay playsinline />
      </template>

      <template v-else>
        <button type="button" class="play" :disabled="!hasVideo" aria-label="Reproducir video del paciente" @click="play">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
        </button>
        <span v-if="!thumb && !isFile" class="caption">Video del paciente</span>
      </template>
    </div>

    <figcaption class="info">
      <h3 class="name">{{ item.name }}</h3>
      <span class="chip">{{ item.case }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
/* el contenedor define el tamaño con estas variables: --card-max, --card-ratio, --card-height, --info-align, --info-text */
.figure {
  display:        flex;
  flex-direction: column;
  align-items:    var(--info-align, center);
  width:          min(100%, var(--card-max, 100%));
  min-width:      0; /* en una tira con scroll, que el ancho lo decida el contenedor y no el alto de la tarjeta */
  margin:         0;
}

.card {
  position:        relative;
  display:         flex;
  align-items:     center;
  justify-content: center;
  width:           100%;
  height:          var(--card-height, auto);
  aspect-ratio:    var(--card-ratio, 4 / 3);
  overflow:        hidden;
  border-radius:   24px;
  background:      #e6dff0;
}

.thumb {
  position:    absolute;
  inset:       0;
  width:       100%;
  height:      100%;
  object-fit:  cover;
  user-select: none;
}

/* oscurece un poco la portada para que el botón de play resalte */
.card:has(.thumb)::after {
  position:       absolute;
  inset:          0;
  background:     rgba(56, 24, 81, .18);
  content:        '';
  pointer-events: none;
}

.play {
  position:        relative;
  z-index:         1; /* por encima de la portada */
  display:         flex;
  align-items:     center;
  justify-content: center;
  width:           68px;
  height:          68px;
  padding:         0;
  border:          0;
  border-radius:   50%;
  background:      #fff;
  color:           var(--primary);
  box-shadow:      0 10px 28px rgba(56, 24, 81, .28);
  cursor:          pointer;
  transition:      transform .2s, box-shadow .2s;
}

.play:hover:not(:disabled) { transform: scale(1.08); box-shadow: 0 14px 32px rgba(56, 24, 81, .35); }
.play:disabled             { cursor: default; }
.play svg                  { width: 26px; height: 26px; margin-left: 3px; fill: currentColor; }

.caption {
  position:   absolute;
  bottom:     10px;
  left:       0;
  right:      0;
  color:      var(--primary);
  font-size:  12px;
  text-align: center;
}

/* el reproductor muestra el video completo (con franjas negras si hace falta), nunca recortado */
.video {
  position:   absolute;
  inset:      0;
  z-index:    2;
  width:      100%;
  height:     100%;
  border:     0;
  background: #000;
  object-fit: contain;
}

.info { display: flex; flex-direction: column; align-items: var(--info-align, center); gap: 10px; margin-top: 20px; }

.name {
  margin:         0;
  color:          var(--primary);
  font-family:    'Playfair Display', serif;
  font-size:      22px;
  font-weight:    600;
  line-height:    1.2;
  letter-spacing: .02em;
  text-align:     var(--info-text, center);
  text-transform: uppercase;
}

.chip {
  padding:        4px 14px;
  border:         1px solid #8a5fb0;
  border-radius:  999px;
  color:          var(--primary);
  font-size:      12px;
  font-weight:    600;
  text-transform: uppercase;
}
</style>
