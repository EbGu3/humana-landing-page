import parkinsonImage        from '~/assets/images/especialidades/parkinson.png'
import epilepsiaImage        from '~/assets/images/especialidades/epilepsia.png'
import columnaVertebralImage from '~/assets/images/especialidades/columna-vertebral.png'
import cirugiaDolorImage     from '~/assets/images/especialidades/cirugia-dolor.png'
import tumorCerebralImage    from '~/assets/images/especialidades/tumore-cerebral.png'
import psicocirugiaImage     from '~/assets/images/especialidades/psicocirugía.png'
import equipoImage           from '~/assets/images/doctores/team.png'
import conocimientoImage     from '~/assets/images/doctores/conocimiento.png'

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
                        label: 'Nosotros',
                        items:
                        [
                            {
                              id:     1,
                              label:  'Quiénes somos',
                              image:  equipoImage,
                              detail: 'Centro de diagnóstico y tratamiento de enfermedades cerebrales',
                              link:   '/nosotros'
                            },
                            {
                              id:     2,
                              label:  'Qué hacemos por usted',
                              image:  tumorCerebralImage,
                              detail: 'Brindamos servicios médicos de salud eficiente y humanitario',
                              link:   '/nosotros#que-hacemos'
                            }
                        ],
                      },
                      {
                        label: 'Especialidades',
                        items:
                        [
                            {
                              id:     1,
                              label:  'Epilepsia',
                              image:  epilepsiaImage,
                              detail: 'Diagnóstico integral y tratamiento personalizado para los trastornos convulsivos.',
                              link:   '/epilepsia'
                            },
                            {
                              id:     2,
                              label:  'Columna vertebral',
                              image:  columnaVertebralImage,
                              detail: 'Cirugía avanzada para aliviar el dolor y mejorar la movilidad.',
                              link:   '/columna'
                            },
                            {
                              id:     3,
                              label:  'Parkinson',
                              image:  parkinsonImage,
                              detail: 'Atención avanzada para trastornos del movimiento para mejorar la calidad de vida.',
                              link:   '/parkinson'
                            },
                            {
                              id:     4,
                              label:  'Cirugía de dolor intratable',
                              image:  cirugiaDolorImage,
                              detail: 'Programas integrados de manejo del dolor adaptados a cada paciente.',
                              link:   '/dolor'
                            },
                            {
                              id:     5,
                              label:  'Tumores cerebrales',
                              image:  tumorCerebralImage,
                              detail: 'Neurooncología de vanguardia con experiencia multidisciplinaria.',
                              link:   '/tumores'
                            },
                            {
                              id:     6,
                              label:  'Psicocirugía',
                              image:  psicocirugiaImage,
                              detail: 'Tratamientos especializados para trastornos neurológicos complejos.',
                              link:   '/psicocirugia'
                            }
                        ],
                      }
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
  },
  {
    label: 'Conocimiento',
    items: [
      {
        id:     2,
        label:  'Investigación científica',
        image:  conocimientoImage,
        detail: 'Este contenido refleja nuestro compromiso continuo con la actualización científica y la excelencia clínica.', // TEXTO que va debajo del título
        link:   '/conocimiento'
      }
    ]
  }
]
