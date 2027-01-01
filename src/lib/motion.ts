/** Framer Motion settings in seconds. The CSS equivalents are in globals.css (:root). */
export const EASE_BRAND: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const DURATION = {
  menu: 0.22,
  reveal: 0.55,
  chart: 0.9,
  counter: 1,
} as const;

export const STAGGER = 0.07;
export const REVEAL_VIEWPORT = { once: true, margin: "-60px" } as const;
