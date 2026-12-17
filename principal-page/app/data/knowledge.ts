import clinicasNeurocienciasImage  from '~/assets/images/libros/clinicas-neurociencias.png'
import cognicionImagen             from '~/assets/images/libros/cognicion-neuropsiquiatrias.png'
import epilepsiaImagen             from '~/assets/images/libros/epilepsia-infancia-adolescencia.png'
import guiasImagen                 from '~/assets/images/libros/guias-regionales.png'
import cognicionFile               from '~/assets/files/cognicion-neuropsiquiatria.pdf'
import epilepsiaFile               from '~/assets/files/epilepsia-infancia-adolescencia.pdf'
import epilepsia2File              from '~/assets/files/epilepsia-multidiciplinario.pdf'

export interface Publication {
  id:     number
  title:  string
  file:   string
  image?: string
}

export const knowledge = {
  eyebrow:      'Conocimiento',
  title:        'Investigación',
  accent:       'científica',
  button:       'Descargar archivo',
  othersButton: 'Otros artículos',
  othersLink:   'https://drive.google.com/drive/folders/1bzfn4KZiQMrS8vkgQEotRJdf4qiA6Pv2'
}

export const publications: Publication[] = [
  {
    id:    1,
    title: 'Cognicion en neuropsiquiatria',
    file:  cognicionFile,
    image: cognicionImagen
  },
  {
    id:    2,
    title: 'Clinicas de Neurociencias',
    file:  epilepsia2File,
    image: clinicasNeurocienciasImage
  },
  {
    id:    3,
    title: 'Guias Regionales de trastornos del sueno',
    file:  '',
    image: guiasImagen
  },
  {
    id:    4,
    title: 'Apuntes de Epilepsia en la infancia y adolescencia',
    file:  epilepsiaFile,
    image: epilepsiaImagen
  }
]
