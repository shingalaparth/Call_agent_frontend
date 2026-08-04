export const SCHEDULE_COLORS = {
  draft:     { bar: "#94a3b8", bg: "rgba(148,163,184,0.15)", label: "Draft"     },
  queued:    { bar: "#eab308", bg: "rgba(234,179,8,0.15)",   label: "Queued"    },
  running:   { bar: "#22c55e", bg: "rgba(34,197,94,0.15)",   label: "Running"   },
  paused:    { bar: "#f97316", bg: "rgba(249,115,22,0.15)",  label: "Paused"    },
  completed: { bar: "#3b82f6", bg: "rgba(59,130,246,0.15)",  label: "Completed" },
};

export const getScheduleColor = (status, isRunning) => {
  if (status === "play") {
    return isRunning ? SCHEDULE_COLORS.running : SCHEDULE_COLORS.queued;
  }
  return SCHEDULE_COLORS[status] ?? SCHEDULE_COLORS.draft;
};

export const pct = (value, total) =>
  total > 0 ? ((value / total) * 100).toFixed(1) : "0.0";
