import { describe, it, expect } from "vitest";
import { dueDate, getStatus } from "./dates";

describe("date rules", () => {
  it("skips weekends", () => {
    expect(dueDate("2027-01-08", "FINGERPRINT")).toBe("2027-01-13");
  });
  it("starts on Monday for a Saturday order", () => {
    expect(dueDate("2027-01-02", "POLICE_CERT")).toBe("2027-01-15");
  });
  it("is at risk, not late, on the due date", () => {
    expect(getStatus("2027-01-11", "RECEIVED")).toBe("AT_RISK");
  });
  it("includes 2 working days ahead, but not 3", () => {
    expect(getStatus("2027-01-13", "RECEIVED")).toBe("AT_RISK");
    expect(getStatus("2027-01-14", "RECEIVED")).toBe("ON_TRACK");
  });
});