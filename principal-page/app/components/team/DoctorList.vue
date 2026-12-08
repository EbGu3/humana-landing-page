<script setup lang="ts">
import { doctors, doctorName } from '~/data/doctors'

const openId = ref<number | null>(doctors[0]?.id ?? null)

const toggle = async (id: number, event: MouseEvent) => {
  const card   = (event.currentTarget as HTMLElement).closest('li')
  openId.value = openId.value === id ? null : id

  // al cerrarse la tarjeta de arriba, la elegida no debe quedar fuera de la vista
  await nextTick()
  card?.scrollIntoView({ block: 'nearest' })
}
</script>

<template>
  <section class="doctor-list" aria-label="Nuestros especialistas">
    <p class="eyebrow">Nuestro equipo</p>
    <h1 class="title">Conoce a nuestros especialistas</h1>

    <ul class="cards">
      <li
        v-for="doctor in doctors" :key="doctor.id"
        class="card" :class="[doctor.gender === 'F' ? 'female' : 'male', { open: openId === doctor.id }]"
      >
        <button type="button" class="toggle" :aria-expanded="openId === doctor.id" @click="toggle(doctor.id, $event)">
          <img
            v-if="openId === doctor.id && doctor.image"
            :src="doctor.image" :alt="doctorName(doctor)" class="photo"
          >

          <span class="body">
            <span class="name">{{ doctorName(doctor) }}</span>
            <span class="specialties">
              <span v-for="specialty in doctor.specialties" :key="specialty" class="chip">{{ specialty }}</span>
            </span>
          </span>
        </button>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.doctor-list { display: none; }

.eyebrow {
  margin:         0 0 8px;
  color:          var(--secondary);
  font-size:      13px;
  font-weight:    600;
  letter-spacing: .18em;
  text-transform: uppercase;
}

.title {
  margin:      0 0 20px;
  color:       var(--primary);
  font-family: 'Playfair Display', serif;
  font-size:   30px;
  font-weight: 600;
  line-height: 1.2;
}

.cards {
  display:        flex;
  flex-direction: column;
  gap:            10px;
  max-width:      420px; /* en tablets las tarjetas no se estiran */
  margin:         0 auto;
  padding:        0;
  list-style:     none;
}

.card {
  overflow:      hidden;
  border:        1px solid #e8eef5;
  border-radius: 18px;
  background:    #fff;
  transition:    background-color .25s;
}

.card.open.male   { border-color: #d6e8f4; background: #e6f1f9; } /* azul */
.card.open.female { border-color: #e4d8ee; background: #f0e8f6; } /* morado */

.toggle {
  display:     block;
  width:       100%;
  padding:     0;
  border:      0;
  background:  none;
  cursor:      pointer;
  font-family: inherit;
  text-align:  left;
}

.photo {
  display:         block;
  width:           100%;
  aspect-ratio:    3 / 4; /* la misma proporción de las fotos: se ven completas */
  object-fit:      cover;
  object-position: top center;
  mix-blend-mode:  multiply; /* tiñe el fondo claro de la foto con el color de la tarjeta */
  mask-image:      linear-gradient(to bottom, #000 70%, transparent);
}

.body {
  display: block;
  padding: 14px 16px 16px;
}

.name {
  display:     block;
  color:       var(--primary);
  font-family: 'Playfair Display', serif;
  font-size:   18px;
  font-weight: 600;
}

.specialties {
  display:    flex;
  flex-wrap:  wrap;
  gap:        6px;
  margin-top: 10px;
}

.chip {
  padding:       4px 12px;
  border-radius: 999px;
  background:    rgb(57 138 121 / 14%); /* --tertiary suave */
  color:         var(--quaternary);
  font-size:     13px;
}

@media (max-width: 900px) {
  .doctor-list {
    display:    block;
    padding:    20px 14px 32px;
    text-align: center;
  }
}
</style>
