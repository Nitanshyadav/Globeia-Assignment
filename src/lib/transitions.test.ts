import { describe, it, expect } from "vitest";
import { applyAction } from "./transitions";

const at = (stage: string, heldFrom: string | null = null) => ({ stage, heldFrom, holdReason: null });

describe("stage rules", () => {
  it("moves one step", () => expect(applyAction(at("RECEIVED"), "NEXT").stage).toBe("DOCS_CHECKED"));
  it("stops at delivered", () => expect(() => applyAction(at("DELIVERED"), "NEXT")).toThrow());
  it("cannot advance while on hold", () => expect(() => applyAction(at("ON_HOLD", "RECEIVED"), "NEXT")).toThrow());
  it("needs a hold reason", () => expect(() => applyAction(at("RECEIVED"), "HOLD", "  ")).toThrow());
  it("returns to the stage it left", () => expect(applyAction(at("ON_HOLD", "SUBMITTED"), "RESUME").stage).toBe("SUBMITTED"));
});