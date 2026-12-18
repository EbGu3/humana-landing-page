<script setup lang="ts">
import { help } from '~/data/epilepsy'

const { section, armed, revealed } = useReveal()
</script>

<template>
  <section id="ayuda" ref="section" class="help" :class="{ armed, revealed }" aria-label="Nosotros te podemos ayudar">
    <h2 class="title font-size-text-1">{{ help.title }} <span class="accent">{{ help.accent }}</span></h2>
    <p class="subtitle font-size-text-2">{{ help.subtitle }}</p>
    <span class="bar" aria-hidden="true" />
    <p class="text font-size-text-3">{{ help.text }}</p>

    <ul class="stats">
      <li v-for="stat in help.stats" :key="stat.value" class="stat">
        <div class="media">
          <div v-if="stat.people" class="people" role="img" :aria-label="`${stat.people.highlighted} de cada ${stat.people.total} personas`">
            <svg v-for="n in stat.people.total" :key="n" viewBox="0 0 26 46" class="person" :class="{ on: n <= stat.people.highlighted }" aria-hidden="true">
              <circle cx="13" cy="6" r="5.5" />
              <path d="M6 16h14a4 4 0 0 1 4 4v12h-4v13H8V32H2V20a4 4 0 0 1 4-4z" />
            </svg>
          </div>
          <img v-else-if="stat.image" :src="stat.image" alt="" class="media-image" draggable="false">
        </div>

        <div class="info">
          <p class="value">{{ stat.value }}</p>
          <p class="description font-size-text-3">{{ stat.description }}</p>
        </div>
      </li>
    </ul>
    <SpecialtyScrollArrow next="#curarse" />
  </section>
</template>

<style scoped>
.help {
  position:   relative;
  display:        flex;
  flex-direction: column;
  align-items:    center;
  padding:        clamp(48px, 7vw, 96px) clamp(20px, 6vw, 96px);
  background:     var(--tone);
  text-align:     center;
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

.subtitle { margin: 0 0 16px; color: #8a5fb0; line-height: 1.5; }

.bar {
  width:         28px;
  height:        2px;
  margin-bottom: 24px;
  background:    #8a5fb0;
}

.text {
  max-width:   860px;
  margin:      0 0 clamp(40px, 5vw, 72px);
  color:       var(--primary);
  line-height: 1.7;
}

/* los dos datos, uno al lado del otro con una línea en medio */
.stats {
  display:               grid;
  grid-template-columns: 1fr 1fr;
  width:                 100%;
  max-width:             1000px;
  margin:                0;
  padding:               0;
  list-style:            none;
}

.stat {
  display:         flex;
  align-items:     center;
  justify-content: center;
  gap:             clamp(16px, 2vw, 28px);
  padding:         8px 24px;
  text-align:      left;
}

.stat + .stat { border-left: 1px solid #e6e0ec; }

.media { display: flex; flex: none; align-items: center; justify-content: center; width: clamp(96px, 10vw, 128px); }

.media-image { width: 100%; height: auto; user-select: none; mix-blend-mode: multiply; } /* funde el fondo blanco de la imagen con el fondo de la sección */

.media-placeholder {
  display:         flex;
  align-items:     center;
  justify-content: center;
  width:           100%;
  aspect-ratio:    1;
  box-sizing:      border-box;
  border:          2px dashed #c5bed3;
  border-radius:   12px;
  color:           var(--primary);
  font-size:       13px;
}

/* personas: las primeras `highlighted` van en azul y el resto en gris lila */
.people {
  display:               grid;
  grid-template-columns: repeat(5, 1fr);
  gap:                   10px 6px;
  width:                 100%;
}

.person        { width: 100%; height: auto; fill: #d3cde0; }
.person.on     { fill: var(--secondary); }

.info { min-width: 0; }

.value {
  margin:      0 0 4px;
  color:       var(--primary);
  font-family: 'Playfair Display', serif;
  font-size:   clamp(40px, 5vw, 64px);
  font-weight: 500;
  line-height: 1.1;
}

.description { max-width: 240px; margin: 0; color: var(--primary); line-height: 1.4; }

@media (max-width: 900px) {
  .title { font-size: clamp(30px, 8.5vw, 40px); }

  .stats { grid-template-columns: 1fr; gap: 28px; max-width: 360px; }

  .stat          { justify-content: flex-start; padding: 0; }
  .stat + .stat  { padding-top: 28px; border-top: 1px solid #e6e0ec; border-left: 0; }

  .media { width: 96px; }
  .value { font-size: 44px; }
}

/* aparición: título, subtítulo, línea y texto suben uno tras otro, y luego las estadísticas */
.help.armed:not(.revealed) > :not(.stats),
.armed:not(.revealed) .stat { opacity: 0; }

.help.armed > :not(.stats),
.armed .stat { transition: opacity .3s; }

.help.revealed > :not(.stats) { animation: rise .8s cubic-bezier(.22, 1, .36, 1) backwards; }
.help.revealed > :nth-child(2) { animation-delay: .08s; }
.help.revealed > :nth-child(3) { animation-delay: .16s; }
.help.revealed > :nth-child(4) { animation-delay: .24s; }
.revealed .stat                { animation: rise .8s cubic-bezier(.22, 1, .36, 1) .4s backwards; }
.revealed .stat + .stat        { animation-delay: .55s; }

@keyframes rise       { from { opacity: 0; transform: translateY(28px); } }
@keyframes from-left  { from { opacity: 0; transform: translateX(-60px); } }
@keyframes from-right { from { opacity: 0; transform: translateX(60px); } }
</style>
