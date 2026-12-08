import doctor1Image from '~/assets/images/doctores/doctor-1-byron-marroquin.png'
import doctor2Image from '~/assets/images/doctores/doctor-2-ander-escobar.png'
import doctor3Image from '~/assets/images/doctores/doctor-3-abel-sanchinel.png'
import doctor4Image from '~/assets/images/doctores/doctor-4-juan-lara.png'
import doctor5Image from '~/assets/images/doctores/doctor-5-diego-jacobs.png'
import doctor6Image from '~/assets/images/doctores/doctor-6-billy-orellana.png'
import doctor7Image from '~/assets/images/doctores/doctora-7-ericka-acosta.png'
import doctor8Image from '~/assets/images/doctores/doctor-8-juan-calderon.png'
import doctor9Image from '~/assets/images/doctores/doctor-9-alfredo-aldana.png'
import doctor10Image from '~/assets/images/doctores/doctor-10-luis-rodriguez.png'
import doctor11Image from '~/assets/images/doctores/doctor-11-williams-figueroa.png'
import doctor12Image from '~/assets/images/doctores/doctor-12-jhordy-ronaldo.png'
import doctor13Image from '~/assets/images/doctores/doctor-13-gabriel-robles.png'
import doctor14Image from '~/assets/images/doctores/doctora-14-ana-sontay.png'


export interface Study {
  institution?: string   // dónde estudió
  degrees:      string[] // especialidades o títulos obtenidos ahí
}

export type Title = 'Dr' | 'Lic'

export interface Doctor {
  id:          number
  name:        string
  title:       Title // doctor(a) o licenciado(a)
  gender:      'M' | 'F'
  specialties: string[]
  description: string
  education:   Study[]
  image?:      string // importar desde ~/assets/images/doctores/
}

const prefixes: Record<Title, Record<Doctor['gender'], string>> = {
  Dr:  { M: 'Dr.',  F: 'Dra.'   },
  Lic: { M: 'Lic.', F: 'Licda.' }
}

export const doctorName = (doctor: Doctor) =>
  `${prefixes[doctor.title][doctor.gender]} ${doctor.name}`

export const doctors: Doctor[] = [
  {
    id:          1,
    name:        'Byron Daniel Bol Marroquín',
    title:       'Dr',
    gender:      'M',
    specialties: ['Neurología', 'Epilepsia'],
    description: 'Jefe de la unidad de Post Procesamiento de Imágenes y Electro Resonancia Avanzada',
    education:   [
        {
          institution: 'Universidad de San Carlos de Guatemala',
          degrees:     ['Médico y Cirujano', 'Médico Internista']
        },
        {
          institution: 'Latin American Summer School of Epilepsy',
          degrees:     ['Escuela de Verano Latinoamericana de Epilepsia']
        }
    ],
    image:       doctor1Image
  },
  {
    id:          2,
    name:        'Ader Guillermo López Escobar',
    title:       'Dr',
    gender:      'M',
    specialties: ['Traumatología', 'Ortopedia'],
    description: 'Jefe de Unidad de Columna y Artroplastia',
    education:   [
        {
          institution: 'Universidad de San Carlos de Guatemala',
          degrees:     ['Médico y Cirujano']
        }
    ],
    image:       doctor2Image
  },
  {
    id:          3,
    name:        'Abel Alejandro Sanabria Sanchinel',
    title:       'Dr',
    gender:      'M',
    specialties: ['Neurocirugía', 'Epilepsia', 'Neurología'],
    description: 'Jefe Neuro y Epileptología Adultos',
    education:   [
        {
          institution: 'Universidad de San Carlos de Guatemala',
          degrees:     [
              'Médico y Cirujano',
              'Post-Grado Especializada en Neurología Clínica'
          ]
        }
    ],
    image:       doctor3Image
  },
  {
    id:          4,
    name:        'Juan Carlos Lara',
    title:       'Dr',
    gender:      'M',
    specialties: ['Neurología', 'Neurocirugía', 'Parkinson', 'Epilepsia'],
    description: 'Neurocirugía Funcional Director Humana',
    education:   [
      {
        institution: 'Instituto Nacional de Neurología y Neurocirugía MVZ México',
        degrees:     [
          'Neurocirujano'
        ]
      }
    ],
    image:       doctor4Image
  },
  {
    id:          5,
    name:        'Diego Jacobs',
    title:       'Lic',
    gender:      'M',
    specialties: ['Neuropsicoterapia', 'Epilepsia', 'Párkinson'],
    description: 'Neuropsicólogo especialista en neuropsicoterapia y evaluación a pacientes con Epilepsia y Párkinson',
    education:   [
      {
        institution: 'Universidad del Valle de Guatemala',
        degrees:     [
          'Posgrado en Neuropsicología Clínica',
          'Postgrado en Intervenciones de la salud'
        ],
      },
      {
        institution: 'Universidad Rafael Landívar',
        degrees:     [
          'Licenciatura en Psicología Clínica'
        ],
      }
    ],
    image:       doctor5Image
  },
  {
    id:          6,
    name:        'Billy Orellana',
    title:       'Dr',
    gender:      'M',
    specialties: ['Neurología'],
    description: 'Neurólogo Pediatra',
    education:   [
      {
        institution: 'Universidad de San Carlos de Guatemala',
        degrees:     [
          'Subespecialidad en Neurología Pediátrica',
          'Maestría en Pediatría',
          'Médico y Cirujano',
          'Especialización en Investigación Científica'
        ],
      }
    ],
    image:       doctor6Image
  },
  {
    id:          7,
    name:        'Erika Acosta',
    title:       'Lic',
    gender:      'F',
    specialties: ['Nutricionista'],
    description: 'Nutricionista',
    education:   [
      {
        institution: 'Universidad Veracruzana de México',
        degrees:     [
          'Licenciada en Nutrición'
        ],
      },
      {
        institution: 'Universidad internacional iberoamericana',
        degrees:     [
          'Maestría Internacional en Nutrición y Dietética'
        ],
      }
    ],
    image:       doctor7Image
  },
  {
    id:          8,
    name:        'Juan Andrés Calderón Martínez',
    title:       'Dr',
    gender:      'M',
    specialties: ['Neurología'],
    description: 'Neuro Epileptólogo Adultos Humana',
    education:   [
      {
        institution: 'Universidad Nacional Autónoma de México',
        degrees:     [
          'Epileptólogo de adultos'
        ],
      },
      {
        institution: 'Universidad San Carlos de Guatemala',
        degrees:     [
          'Médico Internista',
          'Médico y Cirujano'
        ],
      },
    ],
    image:       doctor8Image
  },
  {
    id:          9,
    name:        'Jorge Alfredo León Aldana',
    title:       'Dr',
    gender:      'M',
    specialties: ['Neurología'],
    description: 'Jefe de Neuro Epileptología Pediátrica Humana',
    education:   [
      {
        institution: 'Instituto Nacional de Neurología y neurocirugía MVZ México',
        degrees:     [
          'Epileptologolo egresado'
        ],
      },
      {
        institution: 'Universidad San Carlos de Guatemala',
        degrees:     [
          'Médico y Cirujano',
          'Médico Pediatra',
          'Neurofisiólogo'
        ],
      },
    ],
    image:       doctor9Image
  },
  {
    id:          10,
    name:        'Luis Rodríguez',
    title:       'Lic',
    gender:      'M',
    specialties: ['Epilepsia', 'Epilepsia'],
    description: 'Neuropsicólogo especialista en neuropsicoterapia y evaluación a pacientes con Epilepsia y Párkinson',
    education:   [
      {
        institution: 'Universidad del Valle de Guatemala',
        degrees:     [
          'Maestría en Neuropsicología Aplicada'
        ],
      },
      {
        institution: 'Universidad Mariano Gálvez de Guatemala',
        degrees:     [
          'Licenciatura en Psicología Clínica'
        ],
      },
      {
        institution: 'Universidad Juan Pablo II de Costa Rica',
        degrees:     [
          'Logoterapia en la Vida Cotidiana'
        ],
      },
    ],
    image:       doctor10Image
  },
  {
    id:          11,
    name:        'Williams Alberto González Figueroa',
    title:       'Dr',
    gender:      'M',
    specialties: ['Neurología'],
    description: 'Neurocirujano',
    education:   [
    ],
    image:       doctor11Image
  },
  {
    id:          12,
    name:        'Williams Alberto González Figueroa',
    title:       'Dr',
    gender:      'M',
    specialties: ['Psiquiatría'],
    description: 'Psiquiatra',
    education:   [
    ],
    image:       doctor12Image
  },
  {
    id:          13,
    name:        'Gabriel Robles',
    title:       'Dr',
    gender:      'M',
    specialties: ['Neurología', 'Epilepsia'],
    description: 'Jefe de la Unidad de Post Procesamiento de imágenes y Electro Resonancia Avanzada',
    education:   [
      {
        institution: 'Universidad San Carlos de Guatemala',
        degrees:     [
          'Médico Internista',
          'Médico y Cirujano'
        ],
      }
    ],
    image:       doctor13Image
  },
  {
    id:          14,
    name:        'Ana Sontay',
    title:       'Dr',
    gender:      'F',
    specialties: ['Neurología', 'Epilepsia'],
    description: 'Especialidad de Medicina Interna',
    education:   [
      {
        institution: 'Universidad San Carlos de Guatemala',
        degrees:     [
          'Especialidad en Neurología de Adultos',
          'Maestría y Especialidad en Medicina Interna',
          'Medica y Cirujana'
        ],
      }
    ],
    image:       doctor14Image
  }
]
