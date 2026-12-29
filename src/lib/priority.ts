import { addWorkingDays, dueDate, Service, TODAY } from "./dates";

type O = { reference: string; stage: string; receivedOn: string; service: string; neededBy: string | null };

export function pickTen<T extends O>(orders: T[], today = TODAY) {
  const soon = addWorkingDays(today, 2);
  return orders
    .filter((o) => o.stage !== "DELIVERED" && o.stage !== "ON_HOLD")
    .map((o) => {
      const due = dueDate(o.receivedOn, o.service as Service);
      const target = o.neededBy && o.neededBy < due ? o.neededBy : due;
      const group = target < today ? 1 : target <= soon ? 0 : 2;
      const why = ["Urgent, can still make it", "Already missed", "Coming up"][group];
      return { ...o, target, group, why };
    })
    .sort((a, b) => a.group - b.group || a.target.localeCompare(b.target) || a.reference.localeCompare(b.reference))
    .slice(0, 10);
}