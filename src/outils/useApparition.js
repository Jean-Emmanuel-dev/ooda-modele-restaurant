import { useEffect } from 'react'

// Petit « hook » maison : quand un élément marqué data-apparait entre
// à l'écran, on lui ajoute la classe "visible" (le CSS fait le fondu).
// IntersectionObserver est fourni par le navigateur : c'est léger,
// même sur un Android simple, car rien ne tourne pendant le défilement.
export function useApparition(cle) {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-apparait]:not(.visible)')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('visible'))
      return
    }
    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const entree of entrees) {
          if (entree.isIntersecting) {
            entree.target.classList.add('visible')
            observateur.unobserve(entree.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    elements.forEach((el) => observateur.observe(el))
    return () => observateur.disconnect()
  }, [cle])
}
