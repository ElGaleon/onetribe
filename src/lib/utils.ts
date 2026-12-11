import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Miniatura generata da scripts/make-thumbs.sh; src esterni o già webp restano invariati.
export const thumb = (src: string) =>
  src.startsWith("/images/") ? src.replace(/\.(jpg|png)$/, "-thumb.webp") : src
