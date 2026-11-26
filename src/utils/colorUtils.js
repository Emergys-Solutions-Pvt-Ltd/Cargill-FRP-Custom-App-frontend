/** Converts '#RRGGBB' to 'R, G, B' for use in rgba(var(--x-rgb), alpha). */
export const hexToRgbChannels = (hex) =>
  [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16)).join(', ');
