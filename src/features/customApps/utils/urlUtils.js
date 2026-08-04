export const getAppName = (url, fallback = "Custom App") => {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname.replace("www.", "");
  } catch (error) {
    console.error("Error extracting app name:", error);
    return fallback;
  }
};
