import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from "react";
// Casilla sin marcar antes del primer mensaje: el consentimiento del RGPD tiene que
// ser un gesto del visitante, nunca una casilla premarcada. El enlace va dentro de la
// etiqueta y, al pulsarlo, abre la política sin marcar la casilla.
export function PrivacyConsent({ checked, onCheckedChange, label, linkLabel, policyUrl, showHint, boxRef, }) {
    const hintId = useId();
    return (_jsxs("div", { className: "hera-consent", children: [_jsxs("label", { className: "hera-consent__label", children: [_jsx("input", { ref: boxRef, type: "checkbox", className: "hera-consent__box", checked: checked, onChange: (e) => onCheckedChange(e.target.checked), "aria-required": "true", "aria-label": `${label} ${linkLabel}`, "aria-invalid": showHint || undefined, "aria-describedby": showHint ? hintId : undefined }), _jsxs("span", { children: [label, " ", _jsxs("a", { href: policyUrl, target: "_blank", rel: "noopener noreferrer", children: [linkLabel, _jsx("span", { className: "hera-sr-only", children: " (se abre en otra pesta\u00F1a)" })] })] })] }), showHint && (_jsx("p", { id: hintId, className: "hera-consent__hint", children: "Marca la casilla para enviar tu consulta." }))] }));
}
//# sourceMappingURL=privacy-consent.js.map