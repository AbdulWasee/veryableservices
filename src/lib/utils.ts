import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Turns a root path from /public (e.g. "/images/x.jpg") into a URL that works
 * when the site is served from a sub-folder such as username.github.io/repo-name/.
 * Full URLs (https://...) are returned unchanged.
 */
export function asset(path: string) {
  if (/^[a-z]+:\/\//i.test(path)) return path
  return import.meta.env.BASE_URL + path.replace(/^\/+/, "")
}