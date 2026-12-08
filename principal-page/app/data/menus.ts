import parkinsonImage        from '~/assets/images/especialidades/parkinson.png'
import epilepsiaImage        from '~/assets/images/especialidades/epilepsia.png'
import columnaVertebralImage from '~/assets/images/especialidades/columna-vertebral.png'
import cirugiaDolorImage     from '~/assets/images/especialidades/cirugia-dolor.png'
import tumorCerebralImage    from '~/assets/images/especialidades/tumore-cerebral.png'
import psicocirugiaImage     from '~/assets/images/especialidades/psicocirugía.png'
import equipoImage           from '~/assets/images/doctores/team.png'

export interface MenuItem {
  id:     number
  label:  string
  image:  string
  detail: string
  tone?:  string // color claro del panel, parecido al fondo de la foto
  link?:  string // destino de "Más información"
}

export interface MenuTab {
  label: string
  items: MenuItem[]
}

export const tabs: MenuTab[] =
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

// Opciones de "Nosotros" en el menú móvil
export const aboutLinks: string[] = [
  'Quiénes somos',
  'Qué hacemos por usted',
  'Recurso quirúrgico'
]

// Menú "Información"
export const infoTabs: MenuTab[] = [
  {
    label: 'Especialistas',
    items: [
      {
        id:     1,
        label:  'Equipo médico',
        image:  equipoImage,
        detail: 'Nos dedicamos a ofrecer una atención de excelencia, asegurando que usted y tu familia estén en manos de profesionales íntegros',
        link:   '/equipo'
      }
    ]
  }
]
