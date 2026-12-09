// Lógica compartida de un carrusel: siguiente, anterior y deslizar con el dedo o el mouse
export const useCarousel = (length: number, swipeDistance = 50) => {
  const activeIndex = ref(0)
  const direction   = ref<'next' | 'prev'>('next')

  const goTo = (index: number, to: 'next' | 'prev') => {
    direction.value   = to
    activeIndex.value = (index + length) % length // al final vuelve al inicio
  }

  const next     = () => goTo(activeIndex.value + 1, 'next')
  const previous = () => goTo(activeIndex.value - 1, 'prev')
  const select   = (index: number) => goTo(index, index > activeIndex.value ? 'next' : 'prev')

  let start: { x: number, y: number } | null = null

  const onPointerDown = (event: PointerEvent) => {
    start = { x: event.clientX, y: event.clientY }
  }

  const onPointerUp = (event: PointerEvent) => {
    if (!start) return

    const moveX = event.clientX - start.x
    const moveY = event.clientY - start.y
    start = null

    if (Math.abs(moveX) < swipeDistance || Math.abs(moveX) < Math.abs(moveY)) return

    // de derecha a izquierda = siguiente
    moveX < 0 ? next() : previous()
  }

  const onPointerCancel = () => { start = null }

  return { activeIndex, direction, next, previous, select, onPointerDown, onPointerUp, onPointerCancel }
}
