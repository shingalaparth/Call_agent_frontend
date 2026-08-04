export const retryOptions = [0, 1, 2, 3, 4, 5];

export const reAttemptPeriodOptions = [
  { value: 300, label: "5 minutes" },
  { value: 600, label: "10 minutes" },
  { value: 900, label: "15 minutes" },
  { value: 1800, label: "30 minutes" },
  { value: 3600, label: "1 hour" },
];

export const maxCallDurationOptions = [
  { value: 60, label: "1 minute" },
  { value: 120, label: "2 minutes" },
  { value: 180, label: "3 minutes" },
  { value: 240, label: "4 minutes" },
  { value: 300, label: "5 minutes" },
  { value: 600, label: "10 minutes" },
];

export const CAMPAIGN_STATUS = {
  draft: "draft",
  play: "play",
  paused: "paused",
  completed: "completed",
};

export const CAMPAIGN_STOP_REASON = {
  completed: CAMPAIGN_STATUS.completed,
  paused: CAMPAIGN_STATUS.paused,
  outsideTimeWindow: "outside time window",
  insufficientBalance: "insufficient balance",
  assistantUpdate: "assistant updated",
  organizationArchived: "organization archived",
  workspaceArchived: "workspace archived",
  agentInsufficientBalance: "agent insufficient balance",
  carrierInsufficientBalance: "carrier insufficient balance",
  shopifyUninstalled: "shopify app uninstalled",
  systemMaintenance: "system temporarily unavailable",
};

export const maxConcurrentCallsOptions = [1, 2, 3, 4, 5];

export const maxRescheduledCountOptions = [0, 1, 2, 3, 4, 5];

export const CALL_STATUS_TABS = [
  {
    label: "Pending",
    value: "pending",
    icon: "Hourglass",
    text: "text-yellow-500",
    activeBorder: "data-[state=active]:!border-yellow-500",
    activeBg: "data-[state=active]:!bg-yellow-500/10",
  },
  {
    label: "Failed",
    value: "failed",
    icon: "XCircle",
    text: "text-red-500",
    activeBorder: "data-[state=active]:!border-red-500",
    activeBg: "data-[state=active]:!bg-red-500/10",
  },
  {
    label: "Busy",
    value: "busy",
    icon: "PhoneOff",
    text: "text-teal-400",
    activeBorder: "data-[state=active]:!border-teal-400",
    activeBg: "data-[state=active]:!bg-teal-400/10",
  },
  {
    label: "No Answer",
    value: "no-answer",
    icon: "PhoneMissed",
    text: "text-purple-400",
    activeBorder: "data-[state=active]:!border-purple-400",
    activeBg: "data-[state=active]:!bg-purple-400/10",
  },
  {
    label: "Skipped",
    value: "skipped",
    icon: "FastForward",
    text: "text-indigo-400",
    activeBorder: "data-[state=active]:!border-indigo-400",
    activeBg: "data-[state=active]:!bg-indigo-400/10",
  },
  {
    label: "Completed",
    value: "completed",
    icon: "CheckCircle",
    text: "text-green-500",
    activeBorder: "data-[state=active]:!border-green-500",
    activeBg: "data-[state=active]:!bg-green-500/10",
  },
  {
    label: "Rescheduled",
    value: "rescheduled",
    icon: "CalendarClock",
    text: "text-orange-500",
    activeBorder: "data-[state=active]:!border-orange-500",
    activeBg: "data-[state=active]:!bg-orange-500/10",
  },
  {
    label: "Aborted",
    value: "aborted",
    icon: "Ban",
    text: "text-rose-400",
    activeBorder: "data-[state=active]:!border-rose-400",
    activeBg: "data-[state=active]:!bg-rose-400/10",
  },
  {
    label: "History",
    value: "history",
    icon: "ClipboardList",
    text: "text-blue-400",
    activeBorder: "data-[state=active]:!border-blue-400",
    activeBg: "data-[state=active]:!bg-blue-400/10",
  },
];

export const campaignStatusBadgeColor = {
  [CAMPAIGN_STATUS.draft]: "bg-yellow-500/20 text-yellow-500 border-yellow-500",
  [CAMPAIGN_STATUS.play]: "bg-green-500/20 text-green-500 border-green-500",
  [CAMPAIGN_STATUS.paused]:
    "bg-orange-500/20 text-orange-500 border-orange-500",
  [CAMPAIGN_STATUS.completed]: "bg-blue-500/20 text-blue-500 border-blue-500",
};

export const getCampaignBGColor = (status, is_running) => {
  if (status === CAMPAIGN_STATUS.play && is_running) {
    return "bg-green-500/20 border border-green-500 py-2 px-3 rounded-md";
  } else if (status === CAMPAIGN_STATUS.play && !is_running) {
    return "bg-yellow-500/20 border border-yellow-500 py-2 px-3 rounded-md";
  } else {
    return null;
  }
};
