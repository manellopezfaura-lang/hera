import { type Ref } from "react";
interface PrivacyConsentProps {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    label: string;
    linkLabel: string;
    policyUrl: string;
    /** Intentó enviar sin marcarla: se explica bajo la casilla */
    showHint: boolean;
    boxRef: Ref<HTMLInputElement>;
}
export declare function PrivacyConsent({ checked, onCheckedChange, label, linkLabel, policyUrl, showHint, boxRef, }: PrivacyConsentProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=privacy-consent.d.ts.map