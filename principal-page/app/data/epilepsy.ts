import { yearsOfWork } from '~/data/site'
import resonanciaImage from '~/assets/images/especialidades/epilepsia/resonancia.png'

export const epilepsy = {
  eyebrow: 'Epilepsia',
  title:   'Estudio, Tratamiento y Cirugía',
  accent:  () => `desde hace ${yearsOfWork()} años`,
  image:   resonanciaImage,
  button:  'Contáctanos'
}
