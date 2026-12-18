import portadaImagen from '~/assets/images/especialidades/parkinson/portada.png' // imagen pendiente

export const parkinson = {
  eyebrow: 'Parkinson',
  title:   'Pioneros en cirugía de',
  accent:  'Parkinson en Guatemala',
  image:    portadaImagen,
  button:  'Contáctanos'
}

export const what = {
  title:  '¿Qué es',
  accent: 'Parkinson?',
  text: [
    'El Parkinson es una enfermedad degenerativa y progresiva del sistema nervioso que afecta el control voluntario de los movimientos.',
    'Se manifiesta de forma gradual. En ocasiones comienza con un ligero temblor en una mano o una pierna, aunque también puede presentarse con rigidez o lentitud de movimiento; el rostro puede perder expresividad y el habla puede volverse difícil de entender. Con el tiempo, los síntomas avanzan paulatinamente y pueden llegar a ser incapacitantes para quien lo padece.'
  ]
}

export const cause = {
  title:  '¿Qué lo',
  accent: 'causa?', // parte del título con degradado
  text: [
    'Las neuronas del cerebro utilizan una sustancia llamada dopamina, que ayuda a controlar el movimiento de los músculos. En el Parkinson, las neuronas que producen dopamina mueren de forma progresiva y, sin ella, los músculos dejan de recibir los mensajes de coordinación y control del movimiento.',
    'En la mayoría de los casos aparece después de los 50 años y es uno de los problemas del sistema nervioso más comunes en adultos mayores. Se desconoce por qué las neuronas se degeneran, aunque podría influir la carga genética.',
    'Aunque actualmente el Parkinson no tiene cura, existen tratamientos farmacológicos para los distintos síntomas que mejoran notablemente la calidad de vida. El paciente debe llevar además un programa de fisioterapia especializado y, cuando los síntomas dejan de responder a los medicamentos, se debe considerar la opción quirúrgica.'
  ]
}

export const measures = {
  title:  '¿Qué medidas debo tomar',
  accent: 'ante el inicio de la enfermedad?', // parte del título con degradado
  list: [
    'Mantener una dieta saludable',
    'Mantener la actividad física y cognitiva dentro de sus posibilidades',
    'De ser posible, colocar pasamanos o barandales en los lugares más importantes de la casa, como escaleras y baños',
    'Practicar ejercicios mentales y físicos que ayuden a mantenerse activo'
  ]
}

export const surgery = {
  eyebrow: 'Tratamiento',
  title:   '',
  accent: 'Cirugía',
  options: [
    {
      name: 'Estimulación cerebral profunda',
      items: [{ title: '', text: 'Este procedimiento consiste en colocar estimuladores eléctricos en las zonas del cerebro que controlan el movimiento.' }]
    },
    {
      name: 'Cirugía para cortar las vías sobreexcitadas que causan los síntomas del Parkinson'
    },
    {
      name: 'Trasplantes de células madre y otros procedimientos en estudio'
    }
  ]
}
