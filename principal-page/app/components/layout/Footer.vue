<script setup lang="ts">
import logo from '~/assets/images/imagen2.png'
import { whatsappUrl, footerAbout, contactInfo, footerLinks } from '~/data/contact'

const year = new Date().getFullYear()

const footer   = ref<HTMLElement>()
const armed    = ref(false)
const revealed = ref(false)

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  armed.value = true

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry) return

    if (entry.intersectionRatio >= 0.25)     revealed.value = true
    else if (entry.intersectionRatio < 0.15) revealed.value = false
  }, { threshold: [0, 0.05, 0.1, 0.15, 0.25] })

  observer.observe(footer.value!)
  onUnmounted(() => observer.disconnect())
})

const icons = {
  phone:     '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',
  whatsapp:  '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  pin:       '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  maps:      '<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" x2="9" y1="3" y2="18"/><line x1="15" x2="15" y1="6" y2="21"/>',
  waze:      '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
  youtube:   '<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
  facebook:  '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  instagram: '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>'
} as const

type Row = {
  icon: keyof typeof icons | 'none',
  text: string,
  href?: string
}

const telHref = contactInfo.phone.replace(/\D/g, '') ? `tel:${contactInfo.phone.replace(/[^\d+]/g, '')}` : ''

const contact: Row[] = [
  { icon: 'phone',    text: contactInfo.phone,    href: telHref     },
  { icon: 'whatsapp', text: contactInfo.whatsapp, href: whatsappUrl }
]
const location: Row[] = [
  { icon: 'pin',   text: contactInfo.address                                     },
  { icon: 'none',  text: contactInfo.zone                                        },
  { icon: 'waze',  text: 'Cómo llegar con Waze',          href: footerLinks.waze },
  { icon: 'maps',  text: 'Cómo llegar con Google Maps',   href: footerLinks.maps }
]
const socials: Row[] = [
  { icon: 'youtube',   text: 'YouTube',   href: footerLinks.youtube   },
  { icon: 'facebook',  text: 'Facebook',  href: footerLinks.facebook  },
  { icon: 'instagram', text: 'Instagram', href: footerLinks.instagram }
]

const columns = [
  { title: 'Contacto',  rows: contact               },
  { title: 'Ubicación', rows: location              },
  { title: 'Redes',     rows: socials, social: true }
]
</script>

<template>
  <footer id="contacto" ref="footer" class="footer" :class="{ armed, revealed }">
    <div class="top">
      <div class="brand">
        <img :src="logo" alt="Humana" class="logo">
        <p class="about">{{ footerAbout }}</p>
      </div>

      <div class="panel">
        <div v-for="col in columns" :key="col.title" class="col" :class="{ 'col-social': col.social }">
          <h3 class="col-title">{{ col.title }}</h3>
          <ul class="list">
            <li v-for="row in col.rows" :key="row.text">
              <component :is="row.href ? 'a' : 'span'" :href="row.href || undefined" class="row" :class="{ 'no-icon': row.icon === 'none' }"
                         :target="row.href && row.href.startsWith('http') ? '_blank' : undefined"
                         :rel="row.href && row.href.startsWith('http') ? 'noopener' : undefined">
                <svg v-if="row.icon !== 'none'" class="icon" viewBox="0 0 24 24" aria-hidden="true" v-html="icons[row.icon]" />
                <span class="label">{{ row.text }}</span>
              </component>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="bottom">
      <span>© {{ year }} Humana · Centro de <b>Epilepsia</b> y <b>Neurocirugía</b> Funcional | Todos los derechos reservados</span>
    </div>
  </footer>
</template>

<style scoped>

.footer {
  --slant:    36px;
  position:   relative; /* para que la sombra quede por encima de la sección anterior */
  z-index:    1;
  margin-top: auto;
  color:      #fff;
  box-shadow: 0 -14px 36px rgba(0, 0, 0, .30); /* sombra hacia arriba */
}

.top {
  display:               grid;
  grid-template-columns: minmax(240px, 34%) 1fr;
  background:            #fff;
}

.brand {
  display:         flex;
  flex-direction:  column;
  align-items:     center;
  justify-content: center;
  gap:             16px;
  padding:         32px 24px;
}

.logo  {
  display:  block;
  width:    min(240px, 100%);
  height:   auto;
}

.about {
  margin:      0;
  color:       var(--primary);
  font-family: 'Playfair Display', serif;
  font-size: 18px;
  max-width:  300px; /* textos largos se parten en líneas en vez de pasar bajo la franja azul */
  text-align: center;
}

.panel {
  display:               grid;
  grid-template-columns: repeat(3, auto);
  justify-content:       space-evenly;
  gap:                   32px 40px;
  margin-left:           calc(var(--slant) * -1);
  padding:               40px 56px 40px calc(var(--slant) + 56px);
  background:            var(--secondary);
  clip-path:             polygon(var(--slant) 0, 100% 0, 100% 100%, 0 100%);
}

.col-title {
  margin:       0 0 16px;
  font-family: 'Playfair Display', serif;
  font-size:    20px;
  font-weight:  700;
}

.list {
  display:        flex;
  flex-direction: column;
  gap:            12px;
  margin:         0;
  padding:        0;
  list-style:     none;
}

.row {
  display:         flex;
  align-items:     center;
  gap:             10px;
  color:           #fff;
  font-size:       15px;
  text-decoration: none;
}

a.row:hover {
  background:    var(--tertiary);
  border-radius: 20px;
  padding:       0.5rem 1rem;
}

/* fila sin ícono: el texto queda alineado con el texto de la fila de arriba y puede partirse en varias líneas */
.row.no-icon { align-items: flex-start; max-width: 230px; padding-left: 28px; line-height: 1.35; }

.icon {
  flex:            none;
  width:           18px;
  height:          18px;
  fill:            none;
  stroke:          currentColor;
  stroke-width:    2;
  stroke-linecap:  round;
  stroke-linejoin: round;
}

.bottom {
  display:         flex;
  flex-wrap:       wrap;
  justify-content: center;
  gap:             8px 40px;
  text-align:      center;
  padding:         14px clamp(24px, 6vw, 56px);
  background:      color-mix(in srgb, var(--secondary) 65%, #000);
  font-size:       13px;
}

.bottom b {
  color:       #8fd0ff;
  font-weight: 500;
}

/* aparición: se oculta antes de animar y se desvanece al salir para poder repetirse */
.armed:not(.revealed) .brand,
.armed:not(.revealed) .col,
.armed:not(.revealed) .bottom { opacity: 0; }

.armed .brand,
.armed .col,
.armed .bottom { transition: opacity .3s; }

.revealed .brand  { animation: from-left .9s cubic-bezier(.22, 1, .36, 1) backwards; }
.revealed .col    { animation: rise .8s cubic-bezier(.22, 1, .36, 1) backwards; }
.revealed .bottom { animation: fade 1s ease .5s backwards; }

.revealed .col:nth-child(1) { animation-delay: .15s; }
.revealed .col:nth-child(2) { animation-delay: .25s; }
.revealed .col:nth-child(3) { animation-delay: .35s; }

@keyframes from-left { from { opacity: 0; transform: translateX(-40px); } }
@keyframes rise      { from { opacity: 0; transform: translateY(24px); } }
@keyframes fade      { from { opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  .brand, .col, .bottom { animation: none !important; transition: none !important; }
}

@media (max-width: 900px)
  {

  .footer {
    --slant: 28px;
  }

  .top    {
    grid-template-columns: 1fr;
  }

  .brand  {
    padding: 32px 24px 48px;
    text-align: center;
  }

  .panel {
    grid-template-columns: 1fr;
    justify-content:       stretch;
    gap:                   0;
    margin:                calc(var(--slant) * -1) 0 0;
    padding:               calc(var(--slant) + 28px) 24px 32px;
    text-align:            center;
    clip-path:             polygon(0 var(--slant), 100% 0, 100% 100%, 0 100%);
  }

  .col + .col::before {
    display:    block;
    width:      90px;
    height:     1px;
    margin:     24px auto;
    background: rgba(255, 255, 255, .45);
    content:    '';
  }

  .col-title {
    margin-bottom: 14px;
  }

  .list      {
    align-items: center;
  }

  /* redes: solo íconos en círculos */
  .row.no-icon { padding-left: 0; max-width: 260px; text-align: center; }

  .col-social .list  {
    flex-direction: row;
    justify-content: center;
    gap: 14px;
  }

  .col-social .row  {
    box-sizing:      border-box; /* el tamaño no cambia aunque el hover agregue relleno */
    justify-content: center;
    width:           46px;
    height:          46px;
    border:          1px solid rgba(255, 255, 255, .7);
    border-radius:   50%;
    transition:      transform .2s, background-color .2s;
  }

  /* redes: al pasar el mouse solo suben y cambian de color, sin crecer */
  .col-social a.row:hover {
    padding:    0;
    background: var(--tertiary);
    transform:  translateY(-4px);
  }
  .col-social .label {
    position: absolute;
    width:    1px;
    height:   1px;
    overflow: hidden;
    clip:     rect(0 0 0 0);
  }

  .bottom {
    flex-direction: column;
    align-items:    center;
    text-align:     center;
  }
}
</style>
