import { useId, type Ref } from "react"

interface PrivacyConsentProps {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  label: string
  linkLabel: string
  policyUrl: string
  /** Intentó enviar sin marcarla: se explica bajo la casilla */
  showHint: boolean
  boxRef: Ref<HTMLInputElement>
}

// Casilla sin marcar antes del primer mensaje: el consentimiento del RGPD tiene que
// ser un gesto del visitante, nunca una casilla premarcada. El enlace va dentro de la
// etiqueta y, al pulsarlo, abre la política sin marcar la casilla.
export function PrivacyConsent({
  checked,
  onCheckedChange,
  label,
  linkLabel,
  policyUrl,
  showHint,
  boxRef,
}: PrivacyConsentProps) {
  const hintId = useId()

  return (
    <div className="hera-consent">
      <label className="hera-consent__label">
        <input
          ref={boxRef}
          type="checkbox"
          className="hera-consent__box"
          checked={checked}
          onChange={(e) => onCheckedChange(e.target.checked)}
          // `required` la daría por no válida al cargar; el error solo tras intentar enviar.
          aria-required="true"
          // Sin esto el nombre incluiría el «(se abre en otra pestaña)», que es del enlace.
          aria-label={`${label} ${linkLabel}`}
          aria-invalid={showHint || undefined}
          aria-describedby={showHint ? hintId : undefined}
        />
        <span>
          {label}{" "}
          <a href={policyUrl} target="_blank" rel="noopener noreferrer">
            {linkLabel}
            <span className="hera-sr-only"> (se abre en otra pestaña)</span>
          </a>
        </span>
      </label>
      {showHint && (
        <p id={hintId} className="hera-consent__hint">
          Marca la casilla para enviar tu consulta.
        </p>
      )}
    </div>
  )
}
