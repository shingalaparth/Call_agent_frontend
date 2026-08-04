import {
  Ban,
  CalendarClock,
  CheckCircle,
  FastForward,
  Hourglass,
  PhoneOff,
  ShieldAlert,
  XCircle,
} from "lucide-react";

// Each card represents one logical bucket and may combine multiple raw API status keys.
// When `sources.length > 1` the card renders a subtitle with each source's individual count.
// Order follows the call lifecycle: pre-dial → active → completion → failure → manual.
export const CALL_STATUS_CARDS = [
  {
    key: "pending",
    label: "Pending",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.10)",
    border: "rgba(245,158,11,0.25)",
    icon: Hourglass,
    sources: [
      { status: "pending",     label: "pending"     },
      { status: "initiate",    label: "initiate"    },
      { status: "in-progress", label: "in progress" },
    ],
  },
  {
    key: "completed",
    label: "Completed",
    color: "#22c55e",
    bg: "rgba(34,197,94,0.10)",
    border: "rgba(34,197,94,0.25)",
    icon: CheckCircle,
    sources: [
      { status: "completed", label: "completed" },
      { status: "timeout",   label: "timeout"   },
      { status: "ended",     label: "ended"     },
    ],
  },
  {
    key: "not-reached",
    label: "Not Reached",
    color: "#ec4899",
    bg: "rgba(236,72,153,0.10)",
    border: "rgba(236,72,153,0.25)",
    icon: PhoneOff,
    sources: [
      { status: "busy",      label: "busy"      },
      { status: "no-answer", label: "no answer" },
    ],
  },
  {
    key: "failed",
    label: "Failed",
    color: "#ef4444",
    bg: "rgba(239,68,68,0.10)",
    border: "rgba(239,68,68,0.25)",
    icon: XCircle,
    sources: [{ status: "failed", label: "failed" }],
  },
  {
    key: "validation-failed",
    label: "Validation Failed",
    color: "#dc2626",
    bg: "rgba(220,38,38,0.10)",
    border: "rgba(220,38,38,0.25)",
    icon: ShieldAlert,
    sources: [{ status: "validation-failed", label: "validation failed" }],
  },
  {
    key: "skip",
    label: "Skipped",
    color: "#94a3b8",
    bg: "rgba(148,163,184,0.10)",
    border: "rgba(148,163,184,0.25)",
    icon: FastForward,
    sources: [{ status: "skip", label: "skipped" }],
  },
  {
    key: "rescheduled",
    label: "Rescheduled",
    color: "#0ea5e9",
    bg: "rgba(14,165,233,0.10)",
    border: "rgba(14,165,233,0.25)",
    icon: CalendarClock,
    sources: [{ status: "rescheduled", label: "rescheduled" }],
  },
  {
    key: "aborted",
    label: "Aborted",
    color: "#64748b",
    bg: "rgba(100,116,139,0.10)",
    border: "rgba(100,116,139,0.25)",
    icon: Ban,
    sources: [{ status: "aborted", label: "aborted" }],
  },
];
