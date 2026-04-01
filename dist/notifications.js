/**
 * Notification API contract between the MEPS shell and workspace modules.
 *
 * Modules import {@link notifyShell} to send notifications to the shell.
 * The shell listens for the underlying CustomEvent and renders them in a
 * centralized notification panel. Modules never communicate directly with
 * each other — all communication goes through this shared kernel.
 */
// ── Event constant ───────────────────────────────────────────────────────
/** CustomEvent name used on `window` to deliver notifications to the shell. */
export const SHELL_NOTIFY_EVENT = "meps-shell:notify";
// ── Public API ───────────────────────────────────────────────────────────
/**
 * Send a notification to the MEPS shell.
 *
 * This is the **only** way modules should communicate notifications.
 * Internally dispatches a `CustomEvent` that the shell's
 * `NotificationProvider` listens for.
 *
 * @example
 * ```ts
 * import { notifyShell } from "@meps/shell-contracts";
 *
 * notifyShell({
 *   title: "Export complete",
 *   message: "Your document has been exported.",
 *   type: "success",
 *   source: "translation",
 * });
 * ```
 */
export function notifyShell(payload) {
    if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent(SHELL_NOTIFY_EVENT, { detail: payload }));
    }
}
//# sourceMappingURL=notifications.js.map