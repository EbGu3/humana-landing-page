import portadaImagen from '~/assets/images/especialidades/cirugia/cirugia.png'
import apoyoImagen   from '~/assets/images/especialidades/cirugia/apoyo.png'

export const pain = {
  eyebrow: 'Cirugía de dolor intratable',
  title:   'Cuando la ciencia y el cuidado',
  accent:  'se unen para dar alivio',
  image:   portadaImagen,
  button:  'Contáctanos'
}

export const help = {
  title:  'Nosotros te podemos',
  accent: 'ayudar',
  image: apoyoImagen,
  text: [
    'Vivir con dolor intratable va más allá de lo físico. Se trata de un dolor crónico, intenso y punzante, con poca o nula tolerancia incluso al roce de la zona afectada.',
    'En Humana entendemos que detrás de cada diagnóstico hay una persona, una familia y una historia que merecen ser escuchadas y atendidas con respeto, ciencia y empatía.'
  ]
}

// Sección "Causas más comunes": el título a la izquierda y las causas en filas a la derecha
export const causes = {
  title:  'Causas',
  accent: 'más comunes', // parte del título con degradado
  text: [
    'El dolor intratable puede estar asociado a múltiples condiciones. Aunque cada una afecta el sistema nervioso de forma distinta, todas comparten la necesidad urgente de un tratamiento especializado que devuelva calidad de vida al paciente.'
  ],
  list: [
    'Meningitis',
    'Neuralgia del trigémino',
    'Lesiones nerviosas periféricas',
    'Accidentes cerebrovasculares',
    'Diabetes',
    'Esclerosis múltiple',
    'Escoliosis lumbar',
    'Cirugías o traumatismos previos',
    'Cáncer y otras enfermedades oncológicas'
  ]
}

export const treatment = {
  title: 'Tratamiento',
  text: [
    'Dependiendo de la causa, la ubicación y la severidad del dolor, el tratamiento farmacológico puede no ser suficiente, agotarse o no ser funcional, y el dolor seguir siendo intenso y, en ocasiones, insoportable.',
    'Existen tratamientos neuroquirúrgicos que buscan eliminar la sensibilidad de la región dolorosa sin afectar la funcionalidad del movimiento ni del área afectada, para mejorar la calidad de vida de quien se enfrenta cada día al dolor crónico.',
    'En Humana contamos con la más avanzada tecnología en estereotaxia, neuronavegación y monitoreo de electroencefalograma, que nos permite realizar procedimientos precisos, seguros y efectivos para:'
  ],
  list: [
    'Eliminar o bloquear la transmisión de las señales de dolor sin afectar la movilidad ni otras funciones de la zona tratada.',
    'Implantar estimuladores cerebrales profundos o estimuladores de nervios periféricos, dispositivos que envían impulsos eléctricos para interrumpir las señales de dolor y devolver el control al paciente.'
  ]
}
