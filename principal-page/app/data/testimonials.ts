export type Testimonial = {
  id:        string
  name:      string
  case:      string
  videoUrl:  string
  poster?:   string
}

export const testimonials: Testimonial[] = [
  { id: 'testimonio-1', name: 'Virginia Cano',      case: 'Epilepsia', videoUrl: 'https://youtu.be/JxB5DySbEAg?si=DAFG62pMVARfILiI' },
  { id: 'testimonio-2', name: 'Jairo Hernández',    case: 'Epilepsia', videoUrl: 'https://www.youtube.com/watch?v=WxdWfvOVJhk&t=2s' },
  { id: 'testimonio-3', name: 'Claudia Galvéz',     case: 'Parkinson', videoUrl: 'https://www.youtube.com/watch?v=CuPtaiLtRYU&t=1s' }
]
