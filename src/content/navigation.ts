export type NavLink = { title: string; href: string };
export type NavEntry = { label: string; href: string; menu?: NavLink[] };

export const PODS: NavLink[] = [
  { title: "Product & Full-Stack", href: "/engineering-pods/product-engineering/" },
  { title: "Cloud, DevOps & Data", href: "/engineering-pods/cloud-data/" },
  { title: "SAP & Enterprise Apps", href: "/engineering-pods/sap-enterprise/" },
  { title: "India GCC Setup", href: "/engineering-pods/gcc-setup/" },
];

export const NAV: NavEntry[] = [
  { label: "Claude & AI", href: "/claude-ai/" },
  { label: "AI Back Office", href: "/ai-back-office/" },
  { label: "Engineering Pods", href: "/engineering-pods/product-engineering/", menu: PODS },
  { label: "Security & IR", href: "/security-ir/" },
  { label: "Fractional Leadership", href: "/fractional-leadership/" },
  { label: "Case Studies", href: "/case-studies/" },
];
