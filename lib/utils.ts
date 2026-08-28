import { type ClassValue, clsx } from "clsx";

import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export const rNum = (count: number): number => {
	return Math.floor(Math.random() * Math.floor(count));
};

/** Matches Tailwind `md` / `lg` used by the gallery grids. */
export const BREAKPOINTS = {
	md: 768,
	lg: 1024,
} as const;

/**
 * How many gallery images should use `loading="eager"`.
 * Mobile (< md): 4 · Tablet (< lg): 10 · Desktop: 16
 */
export const getEagerImageCount = (width: number): number => {
	if (width < BREAKPOINTS.md) return 4;
	if (width < BREAKPOINTS.lg) return 10;
	return 16;
};
