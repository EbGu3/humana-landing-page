import portadaImage    from '~/assets/images/especialidades/columna/columna.png'
import revisandoImagen from '~/assets/images/especialidades/columna/revisando.png'

export const spine = {
  eyebrow: 'Columna vertebral',
  title:   'Clínica de atención y cirugía de columna vertebral guiada',
  accent:  'por Neuronavegador',
  image:   portadaImage,
  button:  'Contáctanos'
}


export const why = {
  title:  'Por qué se realiza',
  accent: 'la cirugía de columna',
  image: revisandoImagen,
  text: [
    'Normalmente, las lesiones de la columna evolucionan poco a poco hasta causar molestias graves, como dolor, calambres, adormecimiento o entumecimiento en la espalda, que se irradian hacia las extremidades (brazos o piernas).',
    'La cirugía de columna vertebral puede incluir injertos óseos, terapias percutáneas, radiofrecuencia, refuerzos laminares, rizotomía, vertebroplastia e instrumentación, entre muchos otros procedimientos.',
    'Su objetivo es corregir, descomprimir o estabilizar la columna según la afección que presente, para mantener su funcionalidad.'
  ]
}

// Sección "Funciones principales de la columna": el título a la izquierda y las funciones en filas a la derecha
export const functions = {
  title:  'Funciones principales',
  accent: 'de la columna', // parte del título con degradado
  list: [
    'Sostiene, estabiliza y nos mantiene erguidos',
    'Sujeta, protege, rodea y brinda soporte a la médula espinal por medio de ligamentos, músculos y tendones',
    'Apoyo y sostén estructural',
    'Equilibrio y distribución del peso'
  ]
}

// Sección "Grupos de los niveles de la columna vertebral": opciones que se abren al darles clic
// name = lo que se ve siempre; text = el párrafo que aparece al abrir la opción
export const levels = {
  title:  'Grupos de los niveles de la',
  accent: 'columna vertebral', // parte del título con degradado
  options: [
    {
      name: 'Cervicales (7 vértebras)',
      items: [{ title: '', text: 'Son las vértebras más pequeñas. Sostienen nuestro cráneo y nos permiten realizar los movimientos de la cabeza.' }]
    },
    {
      name: 'Dorsales o torácicas (12 vértebras)',
      items: [{ title: '', text: 'Son vértebras más grandes y de menor movilidad. Mantienen el equilibrio y la estabilidad del cuerpo y sostienen la caja torácica, que protege órganos como los pulmones y el corazón.' }]
    },
    {
      name: 'Lumbares (5 vértebras, espalda media)',
      items: [{ title: '', text: 'Son las vértebras más grandes y las de mayor movilidad. Soportan el peso del tronco, por lo que es el área que con más frecuencia sufre afecciones.' }]
    },
    {
      name: 'Sacras (5 vértebras, espalda baja)',
      items: [{ title: '', text: 'Transmiten sensibilidad, estabilidad y movimiento a la pelvis.' }]
    },
    {
      name: 'Coxis (4 vértebras)',
      items: [{ title: '', text: 'Se encuentra en la parte final de la columna y sirve como punto de unión de músculos, tendones y ligamentos de la región pélvica. Además, distribuye el peso corporal al estar sentado. No presenta movilidad y se le considera un hueso vestigial: más que cumplir una función propia, sella la parte final de la columna.' }]
    }
  ]
}
