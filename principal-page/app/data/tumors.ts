import portadaImagen      from '~/assets/images/especialidades/tumores/portada.png'
import estereotaxiaImagen from '~/assets/images/especialidades/tumores/Estereotaxia.png'
import radioImagen        from '~/assets/images/especialidades/tumores/radioterapia.png'
import quimioImagen       from '~/assets/images/especialidades/tumores/quimioterapia.png'

export const tumors = {
  eyebrow: 'Tumores cerebrales',
  title:   'Especialistas en cirugía de',
  accent:  'Tumores Cerebrales guiada por computadora',
  image:   portadaImagen,
  button:  'Contáctanos'
}

export const navigator = {
  accent:   'Neuronavegador',
  text: [
    'La cirugía cerebral guiada por imágenes en computadora es como tener un GPS en el quirófano. Esta tecnología también se aplica en neurocirugía funcional, con equipos únicos en Guatemala.',
    'A partir de la resonancia magnética se crea una imagen 3D del cerebro para localizar la lesión y elegir la ruta quirúrgica. Durante la operación, esa imagen se vincula con la anatomía del paciente, así sabemos en todo momento dónde estamos con respecto a la lesión.',
    'Humana cuenta con la tecnología para realizar procedimientos neuroquirúrgicos de alto nivel'
  ]
}

export const stereotaxy = {
  title:  'Cirugías cerebrales con aparato de',
  accent: 'Estereotaxia',
  image: estereotaxiaImagen,
  text: [
    'Mediante un halo de estereotaxia, que el neurocirujano programa y fija, es posible abordar estructuras cerebrales profundas con muy alta precisión y mínima invasión, a través de un simple orificio de trépano. Así se llega a un «punto objetivo» con gran seguridad, y hasta allí se puede hacer llegar cualquier material, objeto o tipo de energía.'
  ]
}


export const endoscopy = {
  title:  'Neuro endoscopia',
  accent: 'cerebral',
  text:   'Es un procedimiento de mínima invasión en el que, a través de un pequeño orificio en el cráneo y un lente diminuto, es posible ver en un monitor las estructuras cerebrales más íntimas y tratarlas al mismo tiempo.',
  options: [
    {
      name: 'Colocación de catéteres ventriculares y revisión de válvulas',
      items: [{ title: '', text: 'También permite resolver hidrocefalias sin válvulas, realizar biopsias y resección de tumores cerebrales, evacuar coágulos causados por presión arterial alta y extraer parásitos intraventriculares (cisticercos).' }]
    },
    {
      name: 'Resección de discos intervertebrales en columna con auxilio endoscópico',
      items: [{ title: '', text: 'La endoscopia cerebral es un procedimiento de microcirugía de mínima invasión y bajo riesgo, que puede combinarse con el halo estereotáxico guiado por imágenes computarizadas.' }]
    }
  ]
}


export const radiosurgery = {
  title:  'Cirugía sin Bisturí',
  accent: '(Radiocirugía)',
  text: [
    'Es una técnica de radioterapia selectiva que concentra la máxima radiación en una zona determinada sin afectar al resto del cerebro, a diferencia de la radioterapia convencional.',
    'Se coloca la guía estereotáxica, se localiza la lesión y se aplican haces muy finos de radiación desde múltiples puntos externos que confluyen en ella.',
    'Permite tratar lesiones benignas cuya extirpación implica un alto riesgo, como malformaciones arteriovenosas o tumores (neurinomas, meningiomas), y también lesiones malignas como metástasis únicas o en pequeño número.'
  ]
}


export const types = {
  title:  '¿Qué son los',
  accent: 'Tumores Cerebrales?',
  text:   'Un tumor cerebral es una masa o un crecimiento de células anormales en el cerebro. Existen muchos tipos: algunos no son cancerosos (benignos) y otros sí (malignos). Su presencia puede provocar descargas eléctricas anormales que dan origen a crisis convulsivas. El tratamiento especializado y oportuno, junto con tecnología avanzada, permite al paciente tener una mejor calidad de vida.',
  options: [
    {
      name: 'Tumores Primarios',
      items: [{ title: '', text: 'Los gliomas son tumores que crecen a partir de las células de soporte de las neuronas (células gliales), como los astrocitomas y los oligodendrogliomas. Cuando su crecimiento es muy agresivo se denominan malignos, y existen distintos grados de malignidad. Otros, como los meningiomas, crecen a partir de las meninges (las capas que recubren el cerebro) y por lo regular son de crecimiento lento (benignos).' }]
    },
    {
      name: 'Síntomas',
      items: [{ title: '', text: 'Los síntomas dependen del área del cerebro donde se origina el tumor, de las zonas que afecta al crecer y de su ritmo de crecimiento: los tumores de crecimiento lento tardan más en producir problemas perceptibles. También influye la producción de sustancias, como en los adenomas de hipófisis, que generan distintas hormonas y pueden causar gigantismo, acromegalia, galactorrea o hidrocefalia, entre otros. Sin un control oportuno, incluso pueden llegar a causar coma o la muerte. Estos síntomas no son exclusivos de los tumores, pero deben motivar una consulta médica.' }]
    },
    {
      name: 'Etiología o causa',
      items: [{ title: '', text: 'Intervienen muchos factores, entre ellos los genéticos, los ambientales, la exposición a sustancias cancerígenas y el estado inmunológico. Sin embargo, en esencia son producto de una mutación celular inesperada.' }]
    },
    {
      name: 'Diagnóstico',
      items: [
        { title: '', text: 'Hoy existen varios recursos que permiten identificar lesiones tumorales, como la tomografía (CT), la resonancia magnética (IRM), la tomografía computarizada por emisión de fotón único (SPECT), la tomografía por emisión de positrones (PET) y el electroencefalograma (EEG).' },
        { title: '', text: 'Si su médico sospecha que usted puede tener un tumor cerebral, lo referirá a un hospital especializado en el tratamiento de condiciones cerebrales. Puede ser necesaria una biopsia, en la que se extrae una pequeña muestra de tejido para conocer el tipo y el grado del tumor.' },
        { title: '', text: 'La biopsia generalmente se realiza con anestesia local (a menudo con algún sedante), aunque en ocasiones se hace con anestesia general.' }
      ]
    },
    {
      name: 'Tratamiento',
      items: [
        { title: '', text: 'El tratamiento se diseña de acuerdo con el tipo, el grado y la ubicación del tumor en el cerebro.' },
        { title: '', text: 'La cirugía cerebral, la radioterapia y la quimioterapia son las principales opciones para tratar los tumores cerebrales, y pueden usarse de forma individual o combinada.' }
      ]
    },
    {
      name: 'Cirugía',
      items: [
        { title: '', text: 'Son procedimientos que se realizan bajo anestesia general. Sin embargo, en ocasiones es posible despertar al paciente durante la cirugía para supervisar sus funciones cerebrales, especialmente en tumores ubicados en áreas elocuentes.' },
        { title: '', text: 'Puede que no sea posible extirpar todo el tumor, sobre todo si es de alto grado de malignidad. En ese caso, el paciente generalmente necesitará un tratamiento adicional, como radioterapia y/o quimioterapia, para controlar la parte del tumor que haya quedado.' },
        { title: '', text: 'Durante la operación, el cirujano puede colocar en el lecho quirúrgico medicamentos de quimioterapia de aplicación intratumoral para destruir las células cancerosas.' }
      ]
    }
  ]
}

export const stereotactic = {
  title:  'Radiocirugía',
  accent: 'Estereotáctica',
  options: [
    {
      name: 'La Radiocirugía Estereotáctica',
      items: [{ title: '', text: 'Es una técnica de radioterapia sumamente precisa, desarrollada inicialmente para tratar tumores pequeños y anomalías funcionales del cerebro.' }]
    },
    {
      name: 'Comparación con la radioterapia tradicional',
      items: [{ title: '', text: 'La radiocirugía estereotáctica (SRS) es un procedimiento no quirúrgico que entrega la radiación con gran exactitud y a dosis mucho más altas, en un solo día o en unos pocos días. Requiere recursos especiales para garantizar la precisión del procedimiento y asegurar que los tejidos sanos que rodean la lesión no se dañen.' }]
    },
    {
      name: 'Durante el procedimiento de radiocirugía',
      items: [{ title: '', text: 'Sin bisturí, se coloca al paciente un anillo de estereotaxia, un halo fijado a la cabeza con anestesia local. Luego se toman imágenes para ubicar el tumor y, en la estación de trabajo digital, el neurocirujano define el blanco en toda su extensión y las áreas anatómicas de riesgo.' }]
    },
    {
      name: 'Existen muchas indicaciones para esta tecnología',
      items: [{ title: '', text: 'Por ejemplo: lesiones difíciles de alcanzar; tumores benignos o malignos, primarios del cerebro o metastásicos, únicos o múltiples; tumores de la base del cráneo; malformaciones arteriovenosas (MAV); y condiciones funcionales como dolor (neuralgia del trigémino), dolor por cáncer, movimientos anormales y alteraciones psiquiátricas.' }]
    },
    {
      name: 'Es un procedimiento indoloro',
      items: [{ title: '', text: 'En muchas ocasiones es ambulatorio: el paciente regresa a su domicilio después de un periodo de observación. Su objetivo es alterar el ADN de las células tumorales para frenar el crecimiento del tumor y lograr su reducción paulatina. Los resultados finales se evalúan a largo plazo, entre 18 y 24 meses.' }]
    }
  ]
}

export interface TreatmentItem {
  id:     number
  title:  string
  text:   string
  image?: string
}

export const treatments = {
  eyebrow: 'Tratamientos',
  title:   '',
  accent:  ''
}

export const treatmentItems: TreatmentItem[] = [
  { id: 1,
    title: 'Radioterapia',
    text: 'La radioterapia suele usarse después de una cirugía para eliminar cualquier parte del tumor que no pudo extirparse, o como alternativa a la operación. Es un procedimiento sin dolor que normalmente se administra en sesiones diarias durante varias semanas. La radiocirugía (o cirugía sin bisturí) es una radioterapia altamente concentrada que generalmente se administra en un solo tratamiento.',
    image: radioImagen
  },
  {
    id: 2,
    title: 'Quimioterapia',
    text: 'La quimioterapia utiliza medicamentos para destruir las células cancerosas y se administra por vía oral (tabletas) o por inyección. También puede emplearse para tratar tumores recurrentes',
    image: quimioImagen
  },
]
