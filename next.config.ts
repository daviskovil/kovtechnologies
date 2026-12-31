import type { NextConfig } from "next";

type R = { source: string; destination: string; permanent: true };
const r = (source: string, destination: string): R => ({ source, destination, permanent: true });

const HW = "/services/hardware-software";
const redirects: R[] = [
  // Retired pillars -> six buckets
  r("/hardware", `${HW}/`),
  r("/hardware/computers", `${HW}/laptops-desktops/`),
  r("/hardware/monitors-displays", `${HW}/laptops-desktops/`),
  r("/hardware/accessories", `${HW}/laptops-desktops/`),
  r("/hardware/networking", `${HW}/networking/`),
  r("/hardware/phones-video", `${HW}/networking/`),
  r("/hardware/storage", `${HW}/servers-storage/`),
  r("/hardware/power-ups", `${HW}/servers-storage/`),
  r("/hardware/printers-supplies", `${HW}/printers-peripherals-pos/`),
  r("/hardware/point-of-sale", `${HW}/printers-peripherals-pos/`),
  r("/hardware/office-equipment", `${HW}/printers-peripherals-pos/`),
  r("/software", `${HW}/`),
  r("/software/security", "/services/security/cloud-endpoint/"),
  ...["business-applications", "virtualization", "operating-systems", "data-databases", "development", "graphics-design", "communication", "licensing"].map((s) =>
    r(`/software/${s}`, `${HW}/software-licensing/`)),
  r("/solutions", "/services/"),
  r("/solutions/ai-data", "/services/cloud-apps-ai/ai-automation/"),
  r("/solutions/cloud-infrastructure", "/services/cloud-apps-ai/cloud/"),
  r("/solutions/digital-enablement", "/services/cloud-apps-ai/custom-development/"),
  r("/solutions/workplace-modernization", "/services/managed-services/end-user-support/"),
  r("/solutions/security-continuity", "/services/security/"),
  // Old services
  r("/services/cybersecurity", "/services/security/"),
  r("/services/advisory", "/services/cloud-apps-ai/"),
  r("/services/application-services", "/services/cloud-apps-ai/custom-development/"),
  r("/services/talent-orchestration", "/services/people/"),
  r("/services/procurement", `${HW}/`),
  // Platform services (legacy indexed URLs)
  r("/platform-services", "/services/cloud-apps-ai/enterprise-apps/"),
  r("/platform-services/shopify-back-office-support", "/services/cloud-apps-ai/custom-development/"),
  r("/platform-services/crm-sales-and-marketing-automation", "/services/cloud-apps-ai/integration/"),
  r("/platform-services/erp-and-enterprise-systems", "/services/cloud-apps-ai/enterprise-apps/"),
  ...["sap-permanent-staffing", "sap-flexi-staffing", "sap-contract-staffing"].map((s) => r(`/platform-services/${s}`, "/services/people/staff-augmentation/")),
  ...["oracle", "workday", "salesforce", "microsoft-dynamics", "servicenow", "sap"].map((s) => r(`/platform-services/${s}`, "/services/cloud-apps-ai/enterprise-apps/")),
  ...[
    "sap-s-4-hana-implementation", "sap-successfactors-implementation", "sap-ariba", "sap-fiori", "sap-hybris", "sap-crm", "sap-concur",
    "sap-finance-and-controlling", "sap-materials-management", "sap-supply-chain-management", "sap-extended-warehouse-management",
    "sap-human-capital-management", "sap-business-intelligence", "sap-plant-maintenance", "sap-sales-and-distribution",
    "sap-production-planning", "sap-treasury-and-risk-management", "sap-security-and-grc",
  ].map((s) => r(`/platform-services/${s}`, "/services/cloud-apps-ai/enterprise-apps/#sap")),
  // Other
  r("/blog", "/insights/"),
  r("/faq", "/faqs/"),
  r("/claude-implementation", "/claude-ai/"),
  r("/incident-response", "/security-ir/"),
  r("/partners/incident-response", "/security-ir/#msp"),
  r("/engineering-pods", "/engineering-pods/product-engineering/"),
  r("/testimonials", "/case-studies/"),
  r("/category/blog", "/insights/"),
  r("/category/technology", "/insights/"),
];

const nextConfig: NextConfig = {
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return redirects;
  },
};

export default nextConfig;
