import type { UIMessage } from "ai";
import type { HeraConsent } from "./types";
export interface StoredChat {
    sessionId: string;
    messages: UIMessage[];
    consent: HeraConsent | null;
}
export declare function readStoredChat(key: string): StoredChat | null;
export declare function writeStoredChat(key: string, chat: StoredChat): void;
//# sourceMappingURL=stored-chat.d.ts.map