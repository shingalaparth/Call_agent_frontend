import { isValidPhoneNumber } from "libphonenumber-js";

const isPhoneValid = (phone, countryCode = null) => {
  const raw = typeof phone === "string" ? phone.trim() : "";
  if (!raw) return true;

  try {
    const normalized = raw.replace(/^00/, "+");

    // If countryCode is provided, use it as the default country
    const country = countryCode ? String(countryCode).toUpperCase() : undefined;

    return isValidPhoneNumber(normalized, country);
  } catch {
    return false;
  }
};

export { isPhoneValid };
