export interface TypewriterSegment {
  text:   string
  class?: string
}

interface TypewriterOptions {
  speed?: number // ms por letra
  delay?: number // ms antes de empezar
}

// Escribe los segmentos letra por letra. Se inicia solo al montar el componente.
// Con "reducir movimiento" activado en el sistema, muestra el texto completo.
export const useTypewriter = (segments: TypewriterSegment[], options: TypewriterOptions = {}) => {
  const { speed = 55, delay = 600 } = options

  const total  = segments.reduce((sum, segment) => sum + segment.text.length, 0)
  const count  = ref(0)
  const isDone = computed(() => count.value >= total)

  // Cada segmento con las letras que ya se escribieron
  const parts = computed(() => {
    let left = count.value
    return segments.map(segment => {
      const text = segment.text.slice(0, Math.max(left, 0))
      left -= segment.text.length
      return { text, class: segment.class }
    })
  })

  let timer: ReturnType<typeof setTimeout> | undefined

  const typeNext = () => {
    if (count.value >= total) return
    count.value++
    timer = setTimeout(typeNext, speed)
  }

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      count.value = total
      return
    }
    timer = setTimeout(typeNext, delay)
  })

  onBeforeUnmount(() => clearTimeout(timer))

  return { parts, isDone }
}
