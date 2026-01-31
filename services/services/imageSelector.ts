import type { VisualReminder } from "../types";

const IMAGE_MAP: Record<VisualReminder["type"], string[]> = {
  MEDICINE: [
    "https://images.unsplash.com/photo-1580281657527-47e8f95f8f8f",
    "https://images.unsplash.com/photo-1587854692152-cbe660dbde88"
  ],
  MEAL: [
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    "https://images.unsplash.com/photo-1498837167922-ddd27525d352"
  ],
  APPOINTMENT: [
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef",
    "https://images.unsplash.com/photo-1600959907703-125ba1374a12"
  ],
  OTHER: [
    "https://images.unsplash.com/photo-1506126613408-eca07ce68773",
    "https://images.unsplash.com/photo-1599058917212-d750089bc07c"
  ]
};

export function selectImageForReminder(
  type: VisualReminder["type"]
): string {
  const images = IMAGE_MAP[type];
  return images[Math.floor(Math.random() * images.length)];
}
