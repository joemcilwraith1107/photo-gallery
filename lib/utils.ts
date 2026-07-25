import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export const rNum = async (count: number): Promise<number> => {
	return Math.floor(Math.random() * Math.floor(count));
};
