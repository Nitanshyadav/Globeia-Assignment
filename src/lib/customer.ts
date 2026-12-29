import { dueDate, Service, TODAY } from "./dates";

const MESSAGES: Record<string, string> = {
  RECEIVED: "We have received your order.",
  DOCS_CHECKED: "We have checked your documents.",
  SUBMITTED: "Your application has been submitted to the issuing office.",
  ISSUED: "Your document has been issued and is awaiting delivery.",
  DELIVERED: "Your document has been delivered.",
  ON_HOLD: "Your order is paused. Please contact us so we can help.",
};

export function customerView(o: { reference: string; stage: string; receivedOn: string; service: string }) {
  const due = dueDate(o.receivedOn, o.service as Service);
  let timing = "";
  if (o.stage !== "DELIVERED" && o.stage !== "ON_HOLD") {
    timing = due < TODAY ? "This is taking longer than expected." : `Expected by ${due}.`;
  }
  return { reference: o.reference, message: MESSAGES[o.stage], timing };
}