export interface NavigationItem {
  number: string;
  label: string;
  href: string;
}

export const navigationItems: NavigationItem[] = [
  { number: "01", label: "The Fields", href: "/" },
  { number: "02", label: "The Shrine", href: "/about" },
  { number: "03", label: "The Dojo", href: "/skills" },
  { number: "04", label: "The Stronghold", href: "/experience" },
  { number: "05", label: "The Laboratory", href: "/projects" },
  { number: "06", label: "The Genomics Chamber", href: "/evogenome" },
  { number: "07", label: "The Archive", href: "/research" },
  { number: "08", label: "The Construction Grounds", href: "/infrascan" },
  { number: "09", label: "The Messenger", href: "/contact" },
  { number: "10", label: "The Scroll", href: "/resume" },
];

export function getNavigationNeighbors(currentPath: string) {
  const index = navigationItems.findIndex(item => item.href === currentPath);
  if (index === -1) return { prev: null, next: null };
  const prev = index > 0 ? navigationItems[index - 1] : null;
  const next = index < navigationItems.length - 1 ? navigationItems[index + 1] : null;
  return { prev, next };
}
