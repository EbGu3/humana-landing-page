<script setup lang="ts">
import { cure        } from '~/data/epilepsy'
import { whatsappUrl } from '~/data/contact'

const { section, armed, revealed } = useReveal()
</script>

<template>
  <section id="curarse" ref="section" class="cure" :class="{ armed, revealed }" aria-label="La epilepsia puede curarse">
    <div class="media" aria-hidden="true">
      <img v-if="cure.image" :src="cure.image" alt="" class="cover" draggable="false">
      <div v-else class="cover placeholder">[IMAGEN]</div>
    </div>

    <div class="content">
      <h2 class="title font-size-text-1">{{ cure.title }} <span class="accent">{{ cure.accent }}</span></h2>
      <span class="bar" aria-hidden="true" />

      <p v-for="(paragraph, index) in cure.text" :key="index" class="text font-size-text-2">{{ paragraph }}</p>

      <div class="actions">
        <a :href="whatsappUrl" target="_blank" rel="noopener" class="btn">{{ cure.button }}</a>
      </div>
    </div>
    <SpecialtyScrollArrow next="#protocolo" />
  </section>
</template>

<style scoped>
.cure {
  display:     flex;
  align-items: stretch;
  min-height:  max(480px, 70dvh);
  overflow:    hidden;
  background:  #fff;
}

/* imagen a la izquierda, se desvanece hacia el texto */
.media {
  position:   relative;
  flex:       0 0 50%;
  background: linear-gradient(135deg, #fbeff4, #f7f4f9); /* se ve si no hay imagen */
  mask-image: linear-gradient(to left, transparent 0%, rgba(0, 0, 0, .35) 18%, #000 48%);
}

.cover {
  position:        absolute;
  width:           100%;
  height:          100%;
  object-fit:      cover;
  object-position: center;
  user-select:     none;
}

.placeholder { display: flex; align-items: center; justify-content: center; color: var(--primary); }

.content {
  display:         flex;
  flex:            1;
  flex-direction:  column;
  align-items:     center; /* todo centrado en su mitad de la pantalla */
  justify-content: center;
  box-sizing:      border-box;
  padding:         48px clamp(24px, 5vw, 80px);
  text-align:      center;
}

.title {
  margin:      0 0 12px;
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

.text { max-width: 560px; margin: 0 0 16px; color: var(--primary); line-height: 1.7; }

.actions { display: flex; margin-top: 12px; }

/* mismo botón que "Contáctanos" del inicio */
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

@media (max-width: 900px) {
  .cure  { min-height: 0; }
  .media { display: none; } /* en móvil no se muestra la imagen */

  .content { padding: 40px 20px 48px; }
  .title   { font-size: clamp(30px, 8.5vw, 40px); }
  .accent  { display: block; } /* "curarse" en su propia línea */
  .bar     { margin-bottom: 20px; }

  .actions { flex-direction: column; width: 86%; max-width: 320px; }
  .btn     { justify-content: center; min-height: 52px; font-size: 15px; }
}

/* aparición: la imagen entra desde la izquierda y el contenido sube uno tras otro */
.armed:not(.revealed) .media,
.armed:not(.revealed) .content > * { opacity: 0; }

.armed .media,
.armed .content > * { transition: opacity .3s; }

.revealed .media            { animation: from-left 1s cubic-bezier(.22, 1, .36, 1) backwards; }
.revealed .content > *      { animation: rise .8s cubic-bezier(.22, 1, .36, 1) .15s backwards; }
.revealed .content > :nth-child(2) { animation-delay: .23s; }
.revealed .content > :nth-child(3) { animation-delay: .31s; }
.revealed .content > :nth-child(4) { animation-delay: .39s; }
.revealed .content > :nth-child(5) { animation-delay: .47s; }

@keyframes rise       { from { opacity: 0; transform: translateY(28px); } }
@keyframes from-left  { from { opacity: 0; transform: translateX(-60px); } }
@keyframes from-right { from { opacity: 0; transform: translateX(60px); } }
</style>
