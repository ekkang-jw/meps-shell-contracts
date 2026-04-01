/**
 * @meps/shell-contracts
 *
 * Shared kernel between the MEPS shell and workspace modules.
 * Defines the API contract — types and helper functions — so that
 * modules never communicate directly with each other or touch
 * shell internals.
 */
export { notifyShell, SHELL_NOTIFY_EVENT, } from "./notifications";
export { registerTask, SHELL_TASK_EVENT, } from "./tasks";
//# sourceMappingURL=index.js.map