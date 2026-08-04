import { SCHEDULE_COLORS } from "@/features/admin/utils/constants";
import { CAMPAIGN_STOP_REASON } from "@/features/campaign/utils/constants";
import {
  AlertOctagon,
  Archive,
  ArchiveX,
  CheckCircle,
  Clock,
  FileEdit,
  PauseCircle,
  Phone,
  Play,
  PlugZap,
  RefreshCw,
  ServerCrash,
  Wallet,
  WalletCards,
} from "lucide-react";

// Funnel-strip cards for the "Campaigns by Status" row.
// Reuses SCHEDULE_COLORS so colors match the Gantt chips.
export const CAMPAIGN_STATUS_CARDS = [
  {
    key: "draft",
    label: SCHEDULE_COLORS.draft.label,
    color: SCHEDULE_COLORS.draft.bar,
    bg: SCHEDULE_COLORS.draft.bg,
    border: SCHEDULE_COLORS.draft.bg.replace("0.15", "0.35"),
    icon: FileEdit,
  },
  {
    key: "running",
    label: SCHEDULE_COLORS.running.label,
    color: SCHEDULE_COLORS.running.bar,
    bg: SCHEDULE_COLORS.running.bg,
    border: SCHEDULE_COLORS.running.bg.replace("0.15", "0.35"),
    icon: Play,
  },
  {
    key: "queued",
    label: SCHEDULE_COLORS.queued.label,
    color: SCHEDULE_COLORS.queued.bar,
    bg: SCHEDULE_COLORS.queued.bg,
    border: SCHEDULE_COLORS.queued.bg.replace("0.15", "0.35"),
    icon: Clock,
  },
  {
    key: "paused",
    label: SCHEDULE_COLORS.paused.label,
    color: SCHEDULE_COLORS.paused.bar,
    bg: SCHEDULE_COLORS.paused.bg,
    border: SCHEDULE_COLORS.paused.bg.replace("0.15", "0.35"),
    icon: PauseCircle,
  },
  {
    key: "completed",
    label: SCHEDULE_COLORS.completed.label,
    color: SCHEDULE_COLORS.completed.bar,
    bg: SCHEDULE_COLORS.completed.bg,
    border: SCHEDULE_COLORS.completed.bg.replace("0.15", "0.35"),
    icon: CheckCircle,
  },
];

// Per-stop-reason display metadata.
// Keys must match backend CAMPAIGN_STOP_REASON enum values (see voice-agents-backend/src/shared/utils/enum.ts).
export const CAMPAIGN_STOP_REASON_CARDS = [
  {
    key: CAMPAIGN_STOP_REASON.completed,
    label: "Completed",
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.10)",
    border: "rgba(59,130,246,0.30)",
    icon: CheckCircle,
  },
  {
    key: CAMPAIGN_STOP_REASON.paused,
    label: "Manually Paused",
    color: "#f97316",
    bg: "rgba(249,115,22,0.10)",
    border: "rgba(249,115,22,0.30)",
    icon: PauseCircle,
  },
  {
    key: CAMPAIGN_STOP_REASON.outsideTimeWindow,
    label: "Outside Time Window",
    color: "#a855f7",
    bg: "rgba(168,85,247,0.10)",
    border: "rgba(168,85,247,0.30)",
    icon: Clock,
  },
  {
    key: CAMPAIGN_STOP_REASON.insufficientBalance,
    label: "Insufficient Balance",
    color: "#ef4444",
    bg: "rgba(239,68,68,0.10)",
    border: "rgba(239,68,68,0.30)",
    icon: Wallet,
  },
  {
    key: CAMPAIGN_STOP_REASON.agentInsufficientBalance,
    label: "Agent Low Balance",
    color: "#dc2626",
    bg: "rgba(220,38,38,0.10)",
    border: "rgba(220,38,38,0.30)",
    icon: WalletCards,
  },
  {
    key: CAMPAIGN_STOP_REASON.carrierInsufficientBalance,
    label: "Carrier Low Balance",
    color: "#b91c1c",
    bg: "rgba(185,28,28,0.10)",
    border: "rgba(185,28,28,0.30)",
    icon: Phone,
  },
  {
    key: CAMPAIGN_STOP_REASON.assistantUpdate,
    label: "Assistant Updated",
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.10)",
    border: "rgba(6,182,212,0.30)",
    icon: RefreshCw,
  },
  {
    key: CAMPAIGN_STOP_REASON.organizationArchived,
    label: "Organization Archived",
    color: "#64748b",
    bg: "rgba(100,116,139,0.10)",
    border: "rgba(100,116,139,0.30)",
    icon: Archive,
  },
  {
    key: CAMPAIGN_STOP_REASON.workspaceArchived,
    label: "Workspace Archived",
    color: "#475569",
    bg: "rgba(71,85,105,0.10)",
    border: "rgba(71,85,105,0.30)",
    icon: ArchiveX,
  },
  {
    key: CAMPAIGN_STOP_REASON.shopifyUninstalled,
    label: "Shopify Uninstalled",
    color: "#94a3b8",
    bg: "rgba(148,163,184,0.10)",
    border: "rgba(148,163,184,0.30)",
    icon: PlugZap,
  },
  {
    key: CAMPAIGN_STOP_REASON.systemMaintenance,
    label: "System Unavailable",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.10)",
    border: "rgba(245,158,11,0.30)",
    icon: ServerCrash,
  },
];

// Fallback used if backend ever returns a stopReason we haven't styled.
export const CAMPAIGN_STOP_REASON_FALLBACK = {
  color: "#94a3b8",
  bg: "rgba(148,163,184,0.10)",
  border: "rgba(148,163,184,0.30)",
  icon: AlertOctagon,
};
