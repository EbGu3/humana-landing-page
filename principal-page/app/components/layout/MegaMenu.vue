<script setup lang="ts">
import parkinsonImage        from '~/assets/images/especialidades/parkinson.png'
import epilepsiaImage        from '~/assets/images/especialidades/epilepsia.png'
import columnaVertebralImage from '~/assets/images/especialidades/columna-vertebral.png'
import cirugiaDolorImage     from '~/assets/images/especialidades/cirugia-dolor.png'
import tumorCerebralImage    from '~/assets/images/especialidades/tumore-cerebral.png'
import psicocirugiaImage      from '~/assets/images/especialidades/psicocirugía.png'


interface MenuItem {
  id:     number
  label:  string
  image:  string
  detail: string
  tone?:  string // color claro del panel, parecido al fondo de la foto
}

interface MenuTab {
  label: string
  items: MenuItem[]
}

const tabs: MenuTab[] =
                    [
                      {
                        label: 'Especialistas',
                        items:
                        [
                            {
                              id:     1,
                              label:  'Epilepsia',
                              image:  epilepsiaImage,
                              detail: 'Diagnóstico y tratamiento especializado para pacientes con epilepsia de difícil control'
                            },
                            {
                              id:     2,
                              label:  'Columna vertebral',
                              image:  columnaVertebralImage,
                              detail: 'Cirugía guiada por neuronavegación para corregir, descomprimir o estabilizar la columna y recuperar movilidad.'
                            },
                            {
                              id:     3,
                              label:  'Parkinson',
                              image:  parkinsonImage,
                              detail: 'Tratamiento especializado con medicamentos, fisioterapia y cirugía para controlar los síntomas del Parkinson'
                            },
                            {
                              id:     4,
                              label:  'Cirugía de dolor intratable',
                              image:  cirugiaDolorImage,
                              detail: '¿El dolor te impide caminar o dormir? Existen opciones quirúrgicas para ayudarte a controlarlo.'
                            },
                            {
                              id:     5,
                              label:  'Tumores cerebrales',
                              image:  tumorCerebralImage,
                              detail: '¿Síntomas neurológicos que te preocupan? Una evaluación a tiempo puede hacer la diferencia'
                            },
                            {
                              id:     6,
                              label:  'Psicocirugía',
                              image:  psicocirugiaImage,
                              detail: 'Opción quirúrgica especializada para trastornos mentales graves que no han respondido a otros tratamientos.'
                            }
                        ],
                      },
                      {
                        label: 'Nosotros',
                        items: [],
                      }
                    ]
const activeTab  = ref(tabs[0]!)
const activeItem = ref(tabs[0]!.items[0])

const selectTab = (tab: MenuTab) => {
  activeTab.value  = tab
  activeItem.value = tab.items[0]
}

</script>

<template>
  <div class="mega-menu">
    <div class="tabs">
      <button
        v-for="tab in tabs" :key="tab.label" type="button"
        class="tab" :class="{ active: activeTab.label === tab.label }"
        @click="selectTab(tab)"
      >
        {{ tab.label }}
      </button>
    </div>

    <div class="panel">
      <ul class="list">
        <li v-for="item in activeTab.items" :key="item.id">
          <button
            type="button" class="item" :class="{ active: activeItem?.id === item.id }"
            @mouseenter="activeItem = item" @focus="activeItem = item" @click="activeItem = item"
          >
            <span>{{ item.label }}</span>
            <span class="arrow" aria-hidden="true">›</span>
          </button>
        </li>
      </ul>

      <div v-if="activeItem" class="preview" :style="{ '--tone': activeItem.tone }">
        <img v-if="activeItem.image" :src="activeItem.image" :alt="activeItem.label" class="photo">
        <div v-else class="photo placeholder">[FOTO]</div>
        <div class="fade" aria-hidden="true" />

        <div class="info">
          <h3 class="mg-center" >{{ activeItem.label }}</h3>
          <p style="text-align: center">{{ activeItem.detail || '[Descripción breve de la especialidad y en qué casos ayuda.]' }}</p>
          <a href="#" class="mg-center bt-select">Más información →</a>
        </div>
      </div>
      <div v-else class="preview">
        <p>[Contenido de {{ activeTab.label }}]</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mega-menu {
  display:       flex;
  gap:           22px;
  box-sizing:    border-box;
  padding:       34px clamp(16px, 5vw, 94px) 36px;
  background:    var(--secondary);
  border-radius: 0 0 30px 30px;
  font-family:   'Inter', sans-serif;
}

button {
  border:      0;
  background:  none;
  cursor:      pointer;
  font-family: inherit;
}

.tabs {
  display:        flex;
  flex:           0 0 196px;
  flex-direction: column;
  align-items:    flex-start;
  gap:            24px;
  padding-top:    32px;
}

.tab {
  padding:       0 0 12px;
  border-bottom: 2px solid transparent;
  color:         #fff;
  font-size:     19px;
  font-weight:   600;
}

.tab.active {
  border-bottom-color: #fff;
  font-weight:         700;
}

.panel {
  display:       flex;
  flex:          1;
  min-width:     0;
  min-height:    383px;
  background:    #fff;
  border-radius: 20px;
  overflow:      hidden;
}

.list {
  flex:           0 0 340px;
  display:        flex;
  flex-direction: column;
  gap:            2px;
  box-sizing:     border-box;
  margin:         0;
  padding:        19px 20px;
  border-right:   1px solid #f0eaf4;
  list-style:     none;
}

.item {
  display:         flex;
  align-items:     center;
  justify-content: space-between;
  width:           100%;
  min-height:      55px;
  padding:         0 18px 0 17px;
  border-radius:   10px;
  color:           var(--primary);
  font-size:       19px;
  font-weight:     500;
  text-align:      left;
}

.item.active {
  background:  #e6f1f8;
  font-weight: 600;
}

.arrow {
  color:     var(--secondary);
  font-size: 24px;
}

.preview {
  position:    relative;
  display:     flex;
  flex:        1;
  align-items: center;
  min-width:   0;
  overflow:    hidden;
  background:  var(--tone, #f3efea);
}

.photo {
  position:        absolute;
  top:             0;
  right:           0;
  width:           66%;
  height:          100%;
  object-fit:      cover;
  object-position: center 15%;
}

.placeholder {
  display:     grid;
  place-items: center;
  color:       #7f4996;
  font-size:   15px;
  font-weight: 700;
}

.fade {
  position:       absolute;
  inset:          0;
  pointer-events: none;
  background:     linear-gradient(90deg, var(--tone, #f3efea) 33%, transparent 52%);
}

.info {
  position:       relative;
  display:        flex;
  flex-direction: column;
  align-items:    flex-start;
  gap:            18px;
  box-sizing:     border-box;
  max-width:      340px;
  margin-left:    40px;
}

.info h3 {
  margin:      0;
  color:       #3b1053;
  font-size:   32px;
  font-weight: 700;
}

.info p {
  max-width:   300px;
  margin:      0;
  color:       #4d4a47;
  font-size:   16px;
  line-height: 1.7;
}

.info a {
  padding:         13px 22px;
  border-radius:   999px;
  background:      #22658f;
  color:           #fff;
  font-size:       15px;
  font-weight:     600;
  text-decoration: none;
  white-space:     nowrap;
  transition:      background .2s;
}

.info a:hover {
  background: #1a4f70;
}

/* Panel angosto: las pestañas pasan arriba para que el degradado no tape las caras */
@media (max-width: 1400px) {
  .mega-menu { flex-direction: column; gap: 18px; padding-top: 22px; }
  .tabs      { flex: none; flex-direction: row; padding-top: 0; }
  .list      { flex-basis: 250px; padding: 19px 12px; }
  .item      { padding: 0 12px; font-size: 16px; }
  .info      { max-width: 42%; margin-left: 28px; }
  .info h3   { font-size: 28px; }
}

@media (max-width: 900px) {
  .mega-menu { flex-direction: column; gap: 16px; padding: 20px 16px 24px; }
  .tabs      { flex: none; flex-direction: row; padding-top: 0; }
  .panel     { min-height: 0; }
  .list      { flex: 1; border: 0; padding: 12px; }
  .preview   { display: none; }
}

.mg-center {
  margin-left: auto !important;
  margin-right: auto !important;
  text-align: center !important;
}

</style>
