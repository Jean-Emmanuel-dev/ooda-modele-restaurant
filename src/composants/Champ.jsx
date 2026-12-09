// Un champ de formulaire avec son étiquette, son aide et son erreur.
export default function Champ({ label, name, valeur, onChange, erreur, aide, max, long, autoComplete, type = 'text', ...autres }) {
  const idAide = `${name}-aide`
  const Element = long ? 'textarea' : 'input'
  return (
    <div className="champ">
      <label htmlFor={name}>{label}</label>
      <Element
        id={name}
        type={long ? undefined : type}
        name={name}
        value={valeur}
        onChange={onChange}
        maxLength={max}
        rows={long ? 3 : undefined}
        autoComplete={autoComplete}
        {...autres}
        aria-invalid={erreur ? 'true' : undefined}
        aria-describedby={aide || erreur ? idAide : undefined}
      />
      {(erreur || aide) && (
        <p id={idAide} className={erreur ? 'champ__erreur' : 'aide'}>
          {erreur || aide}
        </p>
      )}
    </div>
  )
}
