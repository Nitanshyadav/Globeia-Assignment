import { describe, it, expect } from "vitest";
import { customerView } from "./customer";

const order = { reference: "PT-1", receivedOn: "2027-01-04", service: "POLICE_CERT" };

describe("customer view", () => {
  it("never shows the hold reason", () => {
    const view = customerView({ ...order, stage: "ON_HOLD", holdReason: "secret note" } as never);
    expect(JSON.stringify(view)).not.toContain("secret note");
  });
  it("does not show a past date as expected", () => {
    const view = customerView({ ...order, receivedOn: "2026-12-01", stage: "SUBMITTED" });
    expect(view.timing).toBe("This is taking longer than expected.");
  });
});