import { describe, expect, it } from "vitest";

import { formatMoney, parseMoneyToMinorUnits } from "@/lib/utils/money";

describe("formatMoney", () => {
  it("formats NGN amounts stored in kobo", () => {
    expect(formatMoney(125_000, "NGN")).toContain("1,250.00");
  });

  it("formats zero USD amounts", () => {
    expect(formatMoney(0, "USD", "en-US")).toContain("0.00");
  });

  it("rejects fractional minor units", () => {
    expect(() => formatMoney(1.5, "NGN")).toThrow(TypeError);
  });
});

describe("parseMoneyToMinorUnits", () => {
  it.each([
    ["1250", 125_000],
    ["1,250", 125_000],
    ["1,250.50", 125_050],
    ["12,345,678.90", 1_234_567_890],
    ["0.99", 99],
    ["10.5", 1_050],
  ])("parses %s", (input, expected) => {
    expect(parseMoneyToMinorUnits(input)).toBe(expected);
  });

  it.each(["", " ", "-1", "1.234", "abc", "1,2,3", "1,00", "12,34"])(
    "rejects %s",
    (input) => {
      expect(parseMoneyToMinorUnits(input)).toBeNull();
    },
  );
});
