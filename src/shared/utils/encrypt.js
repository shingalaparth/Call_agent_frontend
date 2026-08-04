import CryptoJS from "crypto-js";

export const encrypt = (value) => {
  const encrypted = CryptoJS.AES.encrypt(
    String(value),
    import.meta.env.VITE_ENCRYPTION_KEY // MUST MATCH BACKEND
  ).toString();

  return encodeURIComponent(encrypted); // OK for URL
};
