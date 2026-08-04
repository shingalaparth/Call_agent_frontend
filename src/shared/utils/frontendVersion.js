/* global __FRONTEND_VERSION__ */
export const getFrontendVersion = () => {
  return typeof __FRONTEND_VERSION__ !== "undefined"
    ? __FRONTEND_VERSION__
    : "unknown";
};
