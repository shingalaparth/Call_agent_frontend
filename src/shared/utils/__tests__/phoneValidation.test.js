import { isPhoneValid } from "@/shared/utils/phoneValidation";
import { describe, expect, it } from "vitest";

describe("phoneValidation", () => {
  describe('E.164 format with "+" prefix', () => {
    it("should validate valid international numbers with + prefix", () => {
      expect(isPhoneValid("+1234567890")).toBe(false); // Invalid US number format
      expect(isPhoneValid("+14155552222")).toBe(true); // US number
      expect(isPhoneValid("+442071838750")).toBe(true); // UK number
      expect(isPhoneValid("+919876543210")).toBe(true); // India number
      expect(isPhoneValid("+86138123456789")).toBe(true); // China number
      expect(isPhoneValid("+33123456789")).toBe(true); // France number
    });

    it("should reject invalid E.164 format numbers", () => {
      expect(isPhoneValid("+1")).toBe(false); // Too short
      expect(isPhoneValid("+12")).toBe(false); // Too short
      expect(isPhoneValid("+123456789012345678901")).toBe(false); // Too long
      expect(isPhoneValid("+0123456789")).toBe(false); // Invalid country code starting with 0
    });
  });

  describe('Leading "00" prefix normalization', () => {
    it('should normalize "00" prefix to "+" and validate correctly', () => {
      expect(isPhoneValid("001234567890")).toBe(false); // Normalized to +1234567890 but invalid format
      expect(isPhoneValid("0014155552222")).toBe(true); // US number with 00 prefix
      expect(isPhoneValid("00442071838750")).toBe(true); // UK number with 00 prefix
      expect(isPhoneValid("00919876543210")).toBe(true); // India number with 00 prefix
      expect(isPhoneValid("0086138123456789")).toBe(true); // China number with 00 prefix
    });

    it("should reject invalid numbers even after 00 normalization", () => {
      expect(isPhoneValid("001")).toBe(false); // Too short after normalization
      expect(isPhoneValid("0012")).toBe(false); // Too short after normalization
      expect(isPhoneValid("000123456789")).toBe(false); // Invalid country code after normalization
    });

    it("should handle edge cases with 00 prefix", () => {
      expect(isPhoneValid("00")).toBe(false); // Just "00"
      expect(isPhoneValid("000")).toBe(false); // "000" which becomes "+0"
    });
  });

  describe("National numbers with defaultCountry", () => {
    it("should validate US national numbers with country code", () => {
      expect(isPhoneValid("4155552222", "US")).toBe(true);
      expect(isPhoneValid("(415) 555-2222", "US")).toBe(true);
      expect(isPhoneValid("415-555-2222", "US")).toBe(true);
      expect(isPhoneValid("415.555.2222", "US")).toBe(true);
      expect(isPhoneValid("415 555 2222", "US")).toBe(true);
    });

    it("should validate UK national numbers with country code", () => {
      expect(isPhoneValid("2071838750", "GB")).toBe(true);
      expect(isPhoneValid("020 7183 8750", "GB")).toBe(true);
      expect(isPhoneValid("07700 123456", "GB")).toBe(true); // UK mobile
    });

    it("should validate Indian national numbers with country code", () => {
      expect(isPhoneValid("9876543210", "IN")).toBe(true);
      expect(isPhoneValid("98765 43210", "IN")).toBe(true);
      expect(isPhoneValid("011 23456789", "IN")).toBe(true); // Delhi landline
    });

    it("should validate German national numbers with country code", () => {
      expect(isPhoneValid("30 12345678", "DE")).toBe(true);
      expect(isPhoneValid("0172 1234567", "DE")).toBe(true); // Mobile
      expect(isPhoneValid("089 12345678", "DE")).toBe(true); // Munich
    });

    it("should handle case-insensitive country codes", () => {
      expect(isPhoneValid("4155552222", "us")).toBe(true);
      expect(isPhoneValid("4155552222", "Us")).toBe(true);
      expect(isPhoneValid("2071838750", "gb")).toBe(true);
      expect(isPhoneValid("9876543210", "in")).toBe(true);
    });

    it("should reject invalid national numbers even with country code", () => {
      expect(isPhoneValid("123", "US")).toBe(false); // Too short
      expect(isPhoneValid("12345678901234567890", "US")).toBe(false); // Too long
      expect(isPhoneValid("0000000000", "US")).toBe(false); // Invalid US number
    });

    it("should handle invalid country codes gracefully", () => {
      expect(isPhoneValid("4155552222", "XX")).toBe(false); // Invalid country code
      expect(isPhoneValid("4155552222", "ZZ")).toBe(false); // Invalid country code
      expect(isPhoneValid("4155552222", "123")).toBe(false); // Invalid country code format
    });
  });

  describe("Empty string validation", () => {
    it("should return true for empty strings (considered valid)", () => {
      expect(isPhoneValid("")).toBe(true);
      expect(isPhoneValid("   ")).toBe(true); // Whitespace only
      expect(isPhoneValid("\t\n")).toBe(true); // Tabs and newlines
    });

    it("should return true for null and undefined values", () => {
      expect(isPhoneValid(null)).toBe(true);
      expect(isPhoneValid(undefined)).toBe(true);
    });

    it("should return true for empty string with country code", () => {
      expect(isPhoneValid("", "US")).toBe(true);
      expect(isPhoneValid("   ", "GB")).toBe(true);
      expect(isPhoneValid(null, "IN")).toBe(true);
    });
  });

  describe("Invalid inputs and edge cases", () => {
    it("should handle non-string inputs gracefully", () => {
      // Note: The current implementation treats non-strings in a specific way
      expect(isPhoneValid(123456789)).toBe(true); // Number input - gets converted by library
      expect(isPhoneValid(true)).toBe(true); // Boolean input - treated as empty after trim
      expect(isPhoneValid({})).toBe(true); // Object input - treated as empty after trim
      expect(isPhoneValid([])).toBe(true); // Array input - treated as empty after trim
    });

    it("should reject obviously invalid phone numbers", () => {
      expect(isPhoneValid("abc")).toBe(false); // Letters only
      expect(isPhoneValid("123abc")).toBe(false); // Mixed letters and numbers
      expect(isPhoneValid("!@#$%")).toBe(false); // Special characters only
      expect(isPhoneValid("++123456789")).toBe(false); // Double plus
      expect(isPhoneValid("+-123456789")).toBe(false); // Plus and minus
    });

    it("should handle numbers with excessive formatting", () => {
      expect(isPhoneValid("(((415))) 555---2222")).toBe(false); // Excessive formatting
      expect(isPhoneValid("4-1-5-5-5-5-2-2-2-2")).toBe(false); // Over-formatted
    });

    it("should reject numbers that are too short or too long", () => {
      expect(isPhoneValid("1")).toBe(false); // Way too short
      expect(isPhoneValid("12")).toBe(false); // Too short
      expect(isPhoneValid("123456789012345678901234567890")).toBe(false); // Way too long
    });

    it("should handle special formatting characters correctly", () => {
      // These should be valid as they contain proper numbers with formatting
      expect(isPhoneValid("+1 (415) 555-2222")).toBe(true);
      expect(isPhoneValid("+44 20 7183 8750")).toBe(true);

      // But these should be invalid due to improper formatting
      expect(isPhoneValid("+1 () 555-2222")).toBe(false); // Empty area code
      expect(isPhoneValid("+1 (415 555-2222")).toBe(true); // Missing closing paren - but still valid
    });

    it("should handle numbers starting with 0 (without 00 prefix)", () => {
      // These should be handled based on context and country
      expect(isPhoneValid("07700123456", "GB")).toBe(true); // UK mobile
      expect(isPhoneValid("089 12345678", "DE")).toBe(true); // German with leading 0

      // But standalone numbers starting with single 0 without country context should be invalid
      expect(isPhoneValid("01234567890")).toBe(false);
    });
  });

  describe("Country code parameter validation", () => {
    it("should handle various country code formats", () => {
      expect(isPhoneValid("4155552222", "US")).toBe(true);
      expect(isPhoneValid("4155552222", "us")).toBe(true);
      expect(isPhoneValid("4155552222", 1)).toBe(false); // Numeric country code doesn't work
    });

    it("should handle null/undefined country codes", () => {
      expect(isPhoneValid("+14155552222", null)).toBe(true);
      expect(isPhoneValid("+14155552222", undefined)).toBe(true);
    });
  });

  describe("Regression tests for specific issues", () => {
    it("should handle the normalization edge case correctly", () => {
      // Ensure that 00 replacement works correctly
      const phoneWith00 = "0014155552222";
      const phoneWithPlus = "+14155552222";

      expect(isPhoneValid(phoneWith00)).toBe(isPhoneValid(phoneWithPlus));
    });

    it("should maintain consistent behavior for whitespace", () => {
      expect(isPhoneValid(" +14155552222 ")).toBe(true);
      expect(isPhoneValid("\t+14155552222\n")).toBe(true);
      expect(isPhoneValid("  4155552222  ", "US")).toBe(true);
    });

    it("should handle try-catch scenarios", () => {
      // These might cause libphonenumber-js to throw, ensure they return false
      expect(isPhoneValid("+++")).toBe(false);
      expect(isPhoneValid("0000000000000000000000")).toBe(false);
    });
  });
});
