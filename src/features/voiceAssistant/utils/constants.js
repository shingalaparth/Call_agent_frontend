export const ERROR_MESSAGE =
  "Connection error. Please check your internet connection and try again.";

export const WORKING_DAYS = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

export const TOOLS_SLUG = {
  checkMeetingAvailability: "check-meeting-availability",
  ragQuerySearchTool: "rag-query-search-tool",
};

export const DIRECTIONS = [
  {
    id: "outbound",
    title: "Outbound",
    description:
      "Assistant makes calls to your customers — ideal for abandoned cart recovery, follow-ups, and proactive outreach.",
  },
  {
    id: "inbound",
    title: "Inbound",
    description:
      "Assistant receives incoming calls from customers — ideal for support, FAQs, and custom conversational flows.",
  },
];

export const DIRECTION_VALUES = DIRECTIONS.map((d) => d.id);

export const DIRECTION_TYPE = {
  outbound: "outbound",
  inbound: "inbound",
};

export const VARIANTS = [
  {
    id: "abandoned_cart",
    title: "Recover Abandoned Carts",
    description:
      "An AI voice agent that calls shoppers who left items in their cart and converts them into orders.",
    icon: "🛒",
    step: "Preferences",
  },
  {
    id: "cod_to_prepaid",
    title: "Convert COD to Prepaid",
    description:
      "An AI voice agent that calls customers who chose Cash on Delivery, explains the benefit of paying online, and sends a secure payment link when they agree.",
    icon: "💳",
    step: "Offer",
  },
  {
    id: "address_verification",
    title: "Address Verification",
    description:
      "An AI voice agent that calls customers when an order is missing a delivery address, collects the full address during the call, and saves it so the order can be dispatched.",
    icon: "📋",
    step: "Verification",
  },
  {
    id: "custom",
    title: "Custom Agent",
    description:
      "Start from scratch. Set your own call script, tone, and rules. Add your own FAQs and knowledge.",
    icon: "✍️",
    step: "Instructions",
  },
];

export const VARIANT_VALUES = VARIANTS.map((v) => v.id);

export const VARIANT_TYPE = {
  abandonedCart: "abandoned_cart",
  codToPrepaid: "cod_to_prepaid",
  custom: "custom",
  addressVerification: "address_verification",
};

export const GENDER_VALUES = ["male", "female"];

export const LANGUAGES = [
  { value: "hinglish", label: "Hinglish (Hindi + English)" },
  { value: "english", label: "English" },
  { value: "hindi", label: "Hindi" },
  { value: "telugu", label: "Telugu" },
  { value: "tamil", label: "Tamil" },
  { value: "kannada", label: "Kannada" },
  { value: "malayalam", label: "Malayalam" },
  { value: "gujarati", label: "Gujarati" },
  { value: "punjabi", label: "Punjabi" },
  { value: "odia", label: "Odia" },
  { value: "marathi", label: "Marathi" },
];

export const LANGUAGE_VALUES = LANGUAGES.map((l) => l.value);

export const AUDIENCE_OPTIONS = [
  { value: "male", label: "Men", image: "/men.svg" },
  { value: "female", label: "Women", image: "/women.svg" },
  { value: "children", label: "Kids", image: "/kids.svg" },
];

export const AUDIENCE_VALUES = AUDIENCE_OPTIONS.map((o) => o.value);

export const AGE_GROUPS = [
  { value: "gen_z", label: "Gen Z (18–26)" },
  { value: "millennials", label: "Millennials (27–42)" },
  { value: "gen_x", label: "Gen X (43–58)" },
  { value: "boomers", label: "Boomers (55+)" },
];

export const AGE_GROUP_VALUES = AGE_GROUPS.map((g) => g.value);

export const LOCATION_TIERS = [
  { value: "metro_urban", label: "Urban", emoji: "🏙️", sub: "Big cities" },
  { value: "tier1", label: "Tier 1", emoji: "🌆", sub: "State capitals" },
  { value: "tier2", label: "Tier 2", emoji: "🏘️", sub: "Mid-size cities" },
  { value: "tier3", label: "Tier 3", emoji: "🏠", sub: "Smaller towns" },
  {
    value: "rural",
    label: "Rural",
    emoji: "🌾",
    sub: "Villages & small towns",
  },
];

export const LOCATION_TIER_VALUES = LOCATION_TIERS.map((t) => t.value);

export const PAYMENT_OPTIONS = [
  { value: "online", label: "Online", sub: "Online payment only" },
  { value: "cod", label: "COD", sub: "Cash on delivery only" },
  { value: "both", label: "Both", sub: "Online & COD" },
];

export const PAYMENT_OPTION_VALUES = PAYMENT_OPTIONS.map((o) => o.value);

export const VOICE_ASSISTANT_TABS = [
  {
    label: "Instructions",
    value: "instructions",
    icon: "Settings2",
    variantOnly: "custom",
    text: "text-blue-500",
    activePill:
      "data-[state=active]:!bg-blue-500 data-[state=active]:!text-white",
  },
  {
    label: "Identity",
    value: "identity",
    icon: "Fingerprint",
    text: "text-violet-500",
    activePill:
      "data-[state=active]:!bg-violet-500 data-[state=active]:!text-white",
  },
  {
    label: "Preferences",
    value: "audience",
    icon: "Users",
    text: "text-teal-500",
    activePill:
      "data-[state=active]:!bg-teal-500 data-[state=active]:!text-white",
    excludeVariants: ["cod_to_prepaid", "address_verification", "custom"],
  },
  {
    label: "Offer",
    value: "offer",
    icon: "Gift",
    variantOnly: "cod_to_prepaid",
    text: "text-pink-500",
    activePill:
      "data-[state=active]:!bg-pink-500 data-[state=active]:!text-white",
  },
  {
    label: "Verification",
    value: "verification",
    icon: "NotepadTextDashed",
    variantOnly: "address_verification",
    text: "text-cyan-500",
    activePill:
      "data-[state=active]:!bg-cyan-500 data-[state=active]:!text-white",
  },
  {
    label: "Post Action",
    value: "analysis",
    icon: "FileText",
    text: "text-orange-500",
    activePill:
      "data-[state=active]:!bg-orange-500 data-[state=active]:!text-white",
  },
  {
    label: "Knowledge",
    value: "knowledge",
    icon: "BookOpen",
    text: "text-green-500",
    activePill:
      "data-[state=active]:!bg-green-500 data-[state=active]:!text-white",
  },
  {
    label: "Number",
    value: "number",
    icon: "Phone",
    text: "text-rose-500",
    activePill:
      "data-[state=active]:!bg-rose-500 data-[state=active]:!text-white",
  },
];
