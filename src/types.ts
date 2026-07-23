export type Page = "get-started" | "concepts" | "guides" | "reference" | "support";

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

export const navItems = [
  { label: "Get Started", page: "get-started" as Page },
  { label: "Guides", page: "guides" as Page },
  { label: "Concepts", page: "concepts" as Page },
  { label: "API Overview", page: "reference" as Page },
  { label: "Support", page: "support" as Page },
];
