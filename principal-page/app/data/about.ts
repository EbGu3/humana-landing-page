// Contenido de las páginas de "Acerca de > Nosotros".
// Cada página usa el mismo diseño: el texto a la izquierda y, a la derecha, el título, una línea y el subtítulo.

export interface AboutContent {
  title:    string   // primera parte del título
  accent:   string   // parte del título con color (degradado)
  subtitle?: string  // frase breve bajo el título (opcional)
  text:     string[] // texto de apoyo: cada elemento es un párrafo
}

// Página /nosotros
export const whoWeAre: AboutContent = {
  title:    'Quiénes',
  accent:   'somos',
  subtitle: 'Centro de diagnóstico y tratamiento de enfermedades cerebrales',
  text: [
    'Humana es una organización formada por profesionales en neurociencias que trabajan en beneficio de los pacientes con trastornos neurológicos de difícil control, como epilepsia, Parkinson, tumores cerebrales, problemas de columna vertebral y movimientos anormales, entre otros.'
  ]
}

// Sección "Qué hacemos por usted" (va debajo de Quiénes somos): el título a la izquierda y el texto a la derecha
export const whatWeDo: AboutContent = {
  title:  'Qué hacemos',
  accent: 'por usted',
  text: [
    'En Humana brindamos servicios médicos de salud eficientes y humanitarios, bajo un protocolo de atención integral con estándares internacionales que nos permiten dar el mejor tratamiento médico o quirúrgico, adaptado a las necesidades de cada paciente.',
    'Somos un centro de referencia en neurociencias para Guatemala y Centroamérica, donde nuestros médicos cuentan con los mejores recursos para el diagnóstico y el tratamiento de las enfermedades cerebrales.'
  ]
}
