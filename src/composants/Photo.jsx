import { useEffect, useRef, useState } from 'react'

// Une image qui apparaît en fondu une fois téléchargée, au lieu de
// surgir d'un coup. Pendant le chargement, son cadre garde une couleur
// de fond douce (définie en CSS), donc la page ne « saute » pas.
export default function Photo({ className = '', ...props }) {
  const ref = useRef(null)
  const [chargee, setChargee] = useState(false)

  // Image déjà dans le cache du navigateur : elle est prête avant même
  // que React n'écoute onLoad, on vérifie donc au montage.
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setChargee(true)
  }, [props.src])

  return (
    <img
      ref={ref}
      decoding="async"
      {...props}
      className={`photo${chargee ? ' photo--chargee' : ''} ${className}`.trim()}
      onLoad={() => setChargee(true)}
      // En cas d'erreur, on affiche quand même (le texte alt reste lisible).
      onError={() => setChargee(true)}
    />
  )
}
