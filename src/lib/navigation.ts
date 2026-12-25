export type NavItem = {
  href: string;
  label: string;
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/report", label: "Sample Report" },
  { href: "/compare", label: "Compare" },
  { href: "/method", label: "Method" },
  { href: "/contribute", label: "Contribute" },
  { href: "/about", label: "About" },
];
