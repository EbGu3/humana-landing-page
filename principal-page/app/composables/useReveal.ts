// Aparición al hacer scroll: aparece cada vez que se llega a la sección y se reinicia cuando casi ya no se ve.
// Sin animación si el usuario la desactivó. Uso: const { section, armed, revealed } = useReveal()
export const useReveal = () => {
  const section  = ref<HTMLElement>()
  const armed    = ref(false)
  const revealed = ref(false)

  let observer: IntersectionObserver | undefined

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !section.value) return

    armed.value = true

    observer = new IntersectionObserver(([entry]) => {
      if (!entry) return

      if (entry.intersectionRatio >= 0.2)      revealed.value = true
      else if (entry.intersectionRatio < 0.1)  revealed.value = false
    }, { threshold: [0, 0.05, 0.1, 0.2] })

    observer.observe(section.value)
  })

  onBeforeUnmount(() => observer?.disconnect())

  return { section, armed, revealed }
}
