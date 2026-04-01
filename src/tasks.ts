/**
 * Task API contract between the MEPS shell and workspace modules.
 *
 * Modules import {@link registerTask} to push tasks into the shell's
 * centralized task panel. The shell listens for the underlying CustomEvent
 * and renders them. Modules never communicate directly with each other —
 * all communication goes through this shared kernel.
 */

// ── Types ────────────────────────────────────────────────────────────────

export type TaskPriority = "low" | "medium" | "high" | "critical";

export type TaskStatus = "pending" | "in-progress" | "completed";

/** Payload a module sends when registering a new task with the shell. */
export interface RegisterTaskPayload {
  /** Short headline for the task. */
  title: string;
  /** Longer description of what the task involves. */
  description?: string;
  /** Priority level. Defaults to "medium". */
  priority?: TaskPriority;
  /** Current status. Defaults to "pending". */
  status?: TaskStatus;
  /** ISO-8601 date string for the due date (e.g. "2026-04-15"). */
  dueDate?: string;
  /** Person or role the task is assigned to. */
  assignee?: string;
  /** Identifier of the sending module (e.g. "translation"). */
  source?: string;
}

/** Full task object managed by the shell (includes shell-assigned fields). */
export interface ShellTask {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string | null;
  assignee: string;
  source: string;
  createdAt: number;
}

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
export function registerTask(payload: RegisterTaskPayload): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent<RegisterTaskPayload>(SHELL_TASK_EVENT, { detail: payload }),
    );
  }
}
