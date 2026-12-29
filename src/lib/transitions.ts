export const STAGES = ["RECEIVED", "DOCS_CHECKED", "SUBMITTED", "ISSUED", "DELIVERED"];

export type State = { stage: string; heldFrom: string | null; holdReason: string | null };
export type Action = "NEXT" | "HOLD" | "RESUME";

export function applyAction(s: State, action: Action, reason?: string): State {
  if (action === "NEXT") {
    const i = STAGES.indexOf(s.stage);
    if (i < 0 || i === STAGES.length - 1) throw new Error("This order cannot move forward");
    return { stage: STAGES[i + 1], heldFrom: null, holdReason: null };
  }
  if (action === "HOLD") {
    if (!STAGES.includes(s.stage) || s.stage === "DELIVERED") throw new Error("This order cannot be put on hold");
    if (!reason?.trim()) throw new Error("A reason is required");
    return { stage: "ON_HOLD", heldFrom: s.stage, holdReason: reason.trim() };
  }
  if (action === "RESUME") {
    if (s.stage !== "ON_HOLD" || !s.heldFrom) throw new Error("This order is not on hold");
    return { stage: s.heldFrom, heldFrom: null, holdReason: null };
  }
  throw new Error("Unknown action");
}