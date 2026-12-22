import { yearsOfWork }  from '~/data/site'
import resonanciaImage  from '~/assets/images/especialidades/epilepsia/resonancia.png'
import mapaImagen       from '~/assets/images/especialidades/epilepsia/mapa-guatemala.png'
import porcentajeImagen from '~/assets/images/especialidades/epilepsia/porcentaje-personas.png'
import curarseImagen    from '~/assets/images/especialidades/epilepsia/curarse.png'

export const epilepsy = {
  eyebrow: 'Epilepsia',
  title:   'Estudio, Tratamiento y Cirugía',
  accent:  () => `desde hace ${yearsOfWork()} años`,
  image:   resonanciaImage,
  button:  'Contáctanos'
}

export interface HelpStat {
  value:        string
  description:  string
  image?:       string
  people?:      { total: number, highlighted: number }
}

export const help = {
  title:    'Nosotros te podemos',
  accent:   'ayudar',
  subtitle: 'Si usted llegó hasta aquí, está buscando una respuesta diferente.',
  text:     'La epilepsia no es un problema ocasional: es un problema social que afecta a cerca de 325,000 personas en Guatemala y tiene un alto impacto emocional, personal y familiar. En muchos casos, el mayor riesgo no son las crisis en sí, sino el momento y el lugar en que ocurren, ya que pueden poner en peligro la vida del paciente y la de quienes lo rodean.',
  stats: [
    {
      value:       '325,000',
      description: 'de personas padecen de epilepsia en Guatemala.',
      image:       mapaImagen
    },
    {
      value:       '30%',
      description: 'es el porcentaje de pacientes de epilepsia de difícil control.',
      image:      porcentajeImagen
    }
  ] as HelpStat[]
}

export const cure = {
  title:  'La epilepsia puede',
  accent: 'curarse',
  image:  curarseImagen,
  text: [
    'Un buen grupo de las epilepsias que se presentan durante la infancia se curan, y después de un tiempo suficiente de tomar los medicamentos correctos, la persona puede estar libre de crisis sin necesidad de medicarse.',
    'En el Centro de Epilepsia y Neurocirugía Funcional HUMANA contamos con un equipo multidisciplinario de especialistas que trabajan con un mismo objetivo: brindarle una mejor calidad de vida y ofrecerle la mejor alternativa de tratamiento médico-quirúrgico.'
  ],
  button: 'Contáctanos'
}

// Acordeones (se despliegan al darles clic): "Protocolo de estudio" y "Consejos para pacientes"
export interface AccordionItem {
  title: string // título en azul
  text:  string // párrafo debajo del título
}

export interface AccordionOption {
  name:   string          // lo que se ve siempre: 'Primera fase'
  items?: AccordionItem[] // varios títulos, cada uno con su párrafo
  title?: string          // o, si solo hay uno: un título...
  text?:  string          // ...y un párrafo
}

export interface AccordionContent {
  eyebrow?: string  // texto pequeño sobre el título (opcional): 'Tratamiento'
  title:   string
  accent?: string  // parte del título con degradado
  text?:   string  // párrafo debajo del título (opcional)
  options: AccordionOption[]
}

// Sección "Protocolo de estudio" (debajo de "La epilepsia puede curarse")
export const protocol = {
  title:  'Protocolo de estudio de epilepsia',
  accent: 'de difícil control',
  text:   'El Programa de Epilepsia de Difícil Control está dirigido a pacientes que no logran controlar sus crisis a pesar de recibir el tratamiento médico adecuado. Además, los médicos pueden recurrir a él como apoyo para consultar cualquier caso de epilepsia, sin importar su complejidad.',
  options: [
    {
      name: 'Primera fase',
      title: 'Determinar si el paciente tiene una epilepsia refractaria al tratamiento médico',
      text: 'Se analizará el historial clínico de cada paciente y, si puede considerarse que ya no tiene posibilidades de control con el tratamiento médico, se iniciará el protocolo de estudio como candidato a cirugía. Para llegar a esa decisión es necesario responder varias preguntas.'
    },
    {
      name: 'Segunda fase',
      items: [
        {
          title: 'Estudios no invasivos',
          text: 'Cuando se considera que el paciente no tiene posibilidades de control de la epilepsia con medicamentos, se justifica realizar los primeros estudios para definir si es candidato a cirugía.'
        },
        {
          title: 'Resonancia magnética y espectroscopia',
          text: 'Buscan lesiones o “cicatrices” en el cerebro. Estas incluyen alteraciones en la formación del cerebro (displasias corticales, alteraciones de la migración neuronal, esclerosis del hipocampo, atrofia cortical, etc.) y lesiones como malformaciones arteriovenosas cerebrales o tumores cerebrales (meningiomas, gliomas de bajo grado, oligodendrogliomas, metástasis cerebrales, etc.).'
        },
        {
          title: 'Videoencefalograma',
          text: 'Durante un tiempo prolongado, de 48 a 72 horas, se graba la actividad eléctrica cerebral y se intenta registrar las convulsiones para determinar el sitio exacto de origen.'
        },
        {
          title: 'SPECT',
          text: 'Determina los niveles de consumo de nutrientes en las diferentes áreas cerebrales, principalmente el de oxígeno, por medio de la aplicación de materiales con marcadores radiactivos que delimitan las áreas donde aumenta el consumo de oxígeno durante la convulsión y donde disminuye en el período intercrisis (interictal) a causa de un metabolismo lento por las alteraciones funcionales.'
        },
        {
          title: 'Estudios de neuropsicología',
          text: 'Determinan los problemas existentes, como déficit de memoria, lenguaje, juicio, habilidades manuales, etc., causados por la enfermedad. Estos datos, además, permiten correlacionar los focos productores de las crisis epilépticas con alteraciones de la función. En esta fase, el psicólogo profundiza en los efectos sociales intrafamiliares y extrafamiliares que ha tenido la enfermedad, y se diseñan pautas a seguir tanto para el paciente como para su familia.'
        }
      ]
    },
    {
      name: 'Tercera fase',
      title: 'Reevaluación y estudios invasivos',
      text: 'El grupo de especialistas se reunirá y evaluará los resultados de los estudios realizados y decidirá la conveniencia de continuar con el protocolo si existen indicios de que el paciente puede beneficiarse de una cirugía y si los riesgos son aceptables.\n' +
          'Ocasionalmente hay pacientes en los que los estudios no invasivos demuestran resultados poco satisfactorios o no concluyentes; en estos casos es necesario proceder con otras maniobras, como la colocación de electrodos subtemporales y esfenoidales, y otras más complejas, como la colocación de electrodos de profundidad en los hipocampos y de electrodos subdurales para monitoreo crónico.'
    },
    {
      name: 'Cuarta fase',
      items: [
        {
          title: 'Opciones de tratamiento quirúrgico',
          text: 'Si estas evaluaciones arrojan resultados concluyentes, se discute el caso en comité y se decide qué cirugía realizar. Se informa de la opción al paciente y a su familia, junto con el médico tratante, y si están de acuerdo, se procede a la cuarta fase del protocolo: la cirugía.'
        },
        {
          title: 'Cirugías paliativas',
          text: 'Cuando no es posible resecar el foco epileptógeno porque podría dejarle muchos problemas al paciente, se pueden realizar cirugías en las que solo se aísla la parte del cerebro que produce el problema. Esto evita que la convulsión se disemine al resto, con lo cual la intensidad y la frecuencia de las crisis disminuyen.'
        },
        {
          title: 'Resecciones',
          text: 'Se realiza cuando es posible quitar la porción del cerebro productora de las descargas epilépticas sin alterar severamente las capacidades del paciente.'
        },
        {
          title: 'Cuidado de seguimiento',
          text: 'Después del alta, los pacientes continúan bajo la atención de su propio médico, con excepción de las evaluaciones de seguimiento, que normalmente se programan a los dos meses y al año de la cirugía.'
        }
      ]
    }
  ] as AccordionOption[]
}

export const tips = {
  title:  'Consejos para pacientes portadores de',
  accent: 'Epilepsia',
  text: '',
  options: [
    {
      name: 'Consultar con un especialista',
      items: [
        {
          title: '',
          text: 'Con el objetivo de obtener un mejor diagnóstico, muchos pacientes no están controlados por un mal diagnóstico y por ende un mal tratamiento'
        }
      ]
    },
    {
      name: 'Tomar sus medicamentos con regularidad',
      items: [
        {
          title: '',
          text: 'Esto según la recomendación del médico. No todos los medicamentos son para todos los tipos de epilepsia y cada uno tiene peculiaridades e indicaciones exclusivas para cada paciente'
        }
      ]
    },
    {
      name: 'Llevar un control periódico con su médico',
      items: [
        {
          title: '',
          text: 'No por estar libre de crisis por mucho tiempo, significa que está curado. La causa más común de que un paciente con epilepsia controlada presenta una crisis es que descontinuó su medicación'
        }
      ]
    },
    {
      name: 'Mejorar la alimentación',
      items: [
        {
          title: '',
          text: 'Una mala alimentación es una de las causas que provoca crisis epilépticas más frecuentes.'
        }
      ]
    },
    {
      name: 'Informarse',
      items: [
        {
          title: '',
          text: 'Informar a familiares y amigos sobre su padecimiento, así como la forma en la que deben asistirlos en caso de una crisis convulsiva.'
        }
      ]
    },
    {
      name: 'Buscar apoyo',
      items: [
        {
          title: '',
          text: 'Asistir a talleres de autoestima y superación personal.'
        }
      ]
    },
    {
      name: 'Atender la autoestima',
      items: [
        {
          title: '',
          text: 'Puede verse afectada por las diversas problemáticas que enfrenta día con día, por lo que es de suma importancia llevar el tratamiento psicológico o psiquiátrico adecuado'
        }
      ]
    },
  ] as AccordionOption[]
}
