/**
 * Task API contract between the MEPS shell and workspace modules.
 *
 * Modules import {@link registerTask} to push tasks into the shell's
 * centralized task panel. The shell listens for the underlying CustomEvent
 * and renders them. Modules never communicate directly with each other —
 * all communication goes through this shared kernel.
 */
// ── Event constant ───────────────────────────────────────────────────────
/** CustomEvent name used on `window` to deliver tasks to the shell. */
export const SHELL_TASK_EVENT = "meps-shell:task";
// ── Public API ───────────────────────────────────────────────────────────
/**
 * Register a task with the MEPS shell.
 *
 * This is the **only** way modules should communicate tasks.
 * Internally dispatches a `CustomEvent` that the shell's
 * `TaskProvider` listens for.
 *
 * @example
 * ```ts
 * import { registerTask } from "@meps/shell-contracts";
 *
 * registerTask({
 *   title: "Review translation for Article 5",
 *   description: "Final review before publication.",
 *   priority: "high",
 *   dueDate: "2026-04-15",
 *   assignee: "Jane Doe",
 *   source: "translation",
 * });
 * ```
 */
export function registerTask(payload) {
    if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent(SHELL_TASK_EVENT, { detail: payload }));
    }
}
//# sourceMappingURL=tasks.js.map