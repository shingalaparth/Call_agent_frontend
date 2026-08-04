export const WORKSPACE_VARIANT = {
  shopify: "shopify",
  school: "school",
  custom: "custom",
};

export const WORKSPACE_TYPE_OPTIONS = [
  {
    variant: WORKSPACE_VARIANT.shopify,
    label: "Retail Store (Shopify)",
    description: "For e-commerce stores with products, shipping, and customer policies",
    iconBg: "from-blue-100 to-indigo-200",
    iconColor: "text-blue-600",
    badgeText: "Full Features",
    badgeColor: "text-primary bg-primary/10",
  },
  // TODO: School flow hidden — uncomment to re-enable
  // {
  //   variant: WORKSPACE_VARIANT.school,
  //   label: "School / Educational",
  //   description: "For educational institutions with simplified setup and management",
  //   iconBg: "from-emerald-100 to-green-200",
  //   iconColor: "text-emerald-600",
  //   badgeText: "Quick Setup",
  //   badgeColor: "text-emerald-600 bg-emerald-50",
  // },
  {
    variant: WORKSPACE_VARIANT.custom,
    label: "Custom Workspace",
    description: "For any other business type with a fully custom setup",
    iconBg: "from-purple-100 to-violet-200",
    iconColor: "text-purple-600",
    badgeText: "Flexible",
    badgeColor: "text-purple-600 bg-purple-50",
  },
];
