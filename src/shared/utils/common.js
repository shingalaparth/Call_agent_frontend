export const formatRoomNumber = (roomName) => {
  return roomName?.replace("call_", "") ?? "";
};

// Returns the object with empty string/array values stripped out.
// Returns undefined if all values are empty — useful for omitting optional
// payload keys (e.g. icpContext) when the user hasn't selected anything.
export const stripEmpty = (obj) => {
  if (!obj || typeof obj !== "object") return undefined;
  const result = Object.fromEntries(
    Object.entries(obj).filter(([, v]) =>
      Array.isArray(v) ? v.length > 0 : v !== "" && v != null,
    ),
  );
  return Object.keys(result).length > 0 ? result : undefined;
};

export const safeParse = (str) => {
  try {
    return JSON.parse(str);
  } catch {
    return {};
  }
};
