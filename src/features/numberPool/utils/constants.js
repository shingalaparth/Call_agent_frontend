export const NUMBER_STATUS = {
  active: "active",
  releasing: "releasing",
  released: "released",
};

export const numberStatusBadgeColor = {
  [NUMBER_STATUS.active]: "bg-green-500/20 text-green-500 border-green-500",
  [NUMBER_STATUS.releasing]:
    "bg-yellow-500/20 text-yellow-500 border-yellow-500",
  [NUMBER_STATUS.released]: "bg-slate-500/20 text-slate-400 border-slate-500",
};

export const COUNTRY_OPTIONS = [
  { value: "US", label: "United States (+1)" },
  { value: "CA", label: "Canada (+1)" },
  { value: "GB", label: "United Kingdom (+44)" },
  { value: "AU", label: "Australia (+61)" },
  { value: "IN", label: "India (+91)" },
  { value: "DE", label: "Germany (+49)" },
  { value: "FR", label: "France (+33)" },
  { value: "SG", label: "Singapore (+65)" },
  { value: "AE", label: "UAE (+971)" },
];

export const PROVIDER_OPTIONS = [
  { value: "plivo", label: "Plivo" },
  { value: "twilio", label: "Twilio" },
  { value: "vobiz", label: "Vobiz" },
];

export const DEFAULT_PROVIDER = "plivo";

// NOTE: This constant represents the default system provider. 
// We are keeping this variable and its connection across the app (like in NumberSelector.jsx) 
// because it is used to identify the default/system-provided phone numbers.
// If you plan to fully remove the default system provider and only use Twilio/Plivo, 
// you can safely remove this constant and its usages throughout the components.

export const SYSTEM_DEFAULT_PROVIDER = "system_default";


export const formatCents = (cents) => {
  if (cents == null) return "-";
  return `$${(cents / 100).toFixed(2)}`;
};
