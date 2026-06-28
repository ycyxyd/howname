import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

export function scoreColor(score: number) {
  if (score >= 90) return "text-gold-400";
  if (score >= 75) return "text-green-500";
  if (score >= 60) return "text-yellow-500";
  return "text-gray-400";
}
