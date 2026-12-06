export const navItems = [
  { href: "/", label: "خانه", icon: "home" },
  { href: "/menu", label: "منو", icon: "menu" },
  { href: "/branches", label: "شعبه‌ها", icon: "branches" },
  { href: "/about", label: "دایی برار", icon: "about" },
  { href: "/contact", label: "تماس", icon: "contact" },
] as const;

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}
