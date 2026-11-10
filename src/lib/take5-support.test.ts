import { describe, expect, it } from "vitest";
import { take5Reflection } from "./take5-support";

describe("survey reflections", () => {
  it("uses the same reflection for mother every time", () => {
    expect(take5Reflection(0, "mother")).toEqual(take5Reflection(0, "mother"));
    expect(take5Reflection(0, " My mother. ")).toEqual(take5Reflection(0, "mother"));
    expect(take5Reflection(0, "mother")?.kind).toBe("reflection");
  });
  it("allows skipping without generating a reflection", () => {
    expect(take5Reflection(0, "")).toBeNull();
    expect(take5Reflection(1, "   ")).toBeNull();
  });
  it("keeps crisis resources ahead of ordinary reassurance", () => {
    expect(take5Reflection(1, "I want to die")?.kind).toBe("crisis");
  });
});