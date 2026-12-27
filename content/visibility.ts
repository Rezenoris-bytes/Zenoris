import { sections } from "./site";

/** "To add" markers show in development and are hidden in production (.env.production). */
export const showPlaceholders = process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS !== "false";

/** 1-based chapter number of a home-page section. */
export const chapter = (id: string) => sections.findIndex((s) => s.id === id) + 1;

/** Header and menu links. The blog has its own page; the rest are sections of the home page. */
export const navLinks = sections.map((s) => ({ ...s, href: s.id === "blog" ? "/blog" : `/#${s.id}` }));
