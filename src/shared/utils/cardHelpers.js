/**
 * Derives a consistent hue from a name string and returns inline style values
 * for a colored avatar circle. Works in both light and dark mode.
 */
export const getAvatarStyle = (name = "") => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;
  return {
    backgroundColor: `hsl(${hue} 55% 45% / 0.15)`,
    color: `hsl(${hue} 55% 55%)`,
    borderColor: `hsl(${hue} 55% 45% / 0.25)`,
  };
};

/**
 * Returns up to 2 uppercase initials from a name string.
 */
export const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
