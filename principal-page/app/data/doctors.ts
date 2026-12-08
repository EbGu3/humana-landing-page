export interface Doctor {
  id:          number
  name:        string
  gender:      'M' | 'F'
  specialties: string[]
  description: string
  education:   string
  image?:      string // importar desde ~/assets/images/doctores/
}

export const doctors: Doctor[] = [
  {
    id:          1,
    name:        '[Nombre 1]',
    gender:      'M',
    specialties: ['Epilepsia', '[Especialidad B]', '[Especialidad C]'],
    description: '[Una o dos frases sobre su enfoque y cómo ayuda a sus pacientes.]',
    education:   '[Universidad y especialización]'
  },
  {
    id:          2,
    name:        '[Nombre 2]',
    gender:      'F',
    specialties: ['Parkinson', '[Especialidad B]'],
    description: '[Una o dos frases sobre su enfoque y cómo ayuda a sus pacientes.]',
    education:   '[Universidad y especialización]'
  },
  {
    id:          3,
    name:        '[Nombre 3]',
    gender:      'M',
    specialties: ['Columna vertebral', 'Tumores cerebrales'],
    description: '[Una o dos frases sobre su enfoque y cómo ayuda a sus pacientes.]',
    education:   '[Universidad y especialización]'
  }
]
