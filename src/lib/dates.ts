export const TODAY = "2027-01-11"; // change the date here only

export const TARGET_DAYS = { POLICE_CERT: 10, APOSTILLE: 7, FINGERPRINT: 3 } as const;
export type Service = keyof typeof TARGET_DAYS;

export function addWorkingDays(start: string, days: number): string {
  const d = new Date(`${start}T00:00:00Z`);
  let added = 0;
  while (added < days) {
    d.setUTCDate(d.getUTCDate() + 1);
    const weekday = d.getUTCDay(); // 0 = Sunday, 6 = Saturday
    if (weekday !== 0 && weekday !== 6) added++;
  }
  return d.toISOString().slice(0, 10);
}

export function dueDate(receivedOn: string, service: Service): string {
  return addWorkingDays(receivedOn, TARGET_DAYS[service]);
}

export function getStatus(due: string, stage: string, today = TODAY) {
  if (stage === "DELIVERED") return "DELIVERED";
  if (due < today) return "LATE";
  if (due <= addWorkingDays(today, 2)) return "AT_RISK";
  return "ON_TRACK";
}
