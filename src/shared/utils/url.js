export const isValidUrl = (urlString) => {
  try {
    const url = new URL(urlString);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

export const getCustomPageId = (path) => {
  if (!path) return "unknown_page";
  // Handle root path explicitly for clarity
  if (path === "/") return "root";
  return path.replaceAll("/", "_");
};
