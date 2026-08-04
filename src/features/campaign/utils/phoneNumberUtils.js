/**
 * Removes all non-numeric characters from a phone number.
 * @param {string|number} number - The phone number to clean
 * @returns {string} A string containing only numeric digits, or empty string if input is falsy
 * @example
 * cleanPhoneNumber("+91 98765-43210") // returns "919876543210"
 * cleanPhoneNumber("(555) 123-4567") // returns "5551234567"
 */
export const cleanPhoneNumber = (number) => {
  if (!number) return "";
  // Remove all non-numeric characters
  return number.toString().replace(/[^0-9]/g, "");
};

/**
 * Applies a country code to a cleaned phone number if needed.
 * Country code is only applied if the number has 10 or fewer digits,
 * assuming longer numbers already include a country code.
 *
 * @param {string} cleanedNumber - A numeric-only phone number (output of cleanPhoneNumber)
 * @param {string} countryCode - The country code to apply (e.g., "+91", "91", "+1")
 * @returns {string} The phone number with country code applied, or the original number if > 10 digits
 * @example
 * applyCountryCode("9876543210", "+91") // returns "919876543210"
 * applyCountryCode("919876543210", "+91") // returns "919876543210" (unchanged, > 10 digits)
 */
export const applyCountryCode = (cleanedNumber, countryCode) => {
  if (!cleanedNumber) return "";

  // Apply country code only if number length is 10 or less
  if (cleanedNumber.length <= 10) {
    const cleanCode = countryCode ? countryCode.replace(/[^0-9]/g, "") : "";
    return `${cleanCode}${cleanedNumber}`;
  }

  return cleanedNumber;
};
