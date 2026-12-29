import { describe, it, expect } from "vitest";
import { pickTen } from "./priority";

const order = (n: number, stage = "RECEIVED") => ({ reference: `T-${n}`, stage, receivedOn: "2027-01-08", service: "FINGERPRINT", neededBy: null });

describe("today's 10", () => {
  it("picks 10 of 40", () => {
    expect(pickTen(Array.from({ length: 40 }, (_, i) => order(i)))).toHaveLength(10);
  });
  it("skips held and delivered orders", () => {
    expect(pickTen([order(1, "ON_HOLD"), order(2, "DELIVERED")])).toHaveLength(0);
  });
});