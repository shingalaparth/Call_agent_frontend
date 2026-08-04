import { CheckCircle2, Phone, XCircle } from "lucide-react";

const KPI = [
  {
    key: "totalCalls",
    title: "Total Calls",
    icon: Phone,
    color: "#6366f1",
    bg: "rgba(99,102,241,0.12)",
  },
  {
    key: "completed",
    title: "Completed",
    icon: CheckCircle2,
    color: "#22c55e",
    bg: "rgba(34,197,94,0.12)",
  },
  {
    key: "failed",
    title: "Failed",
    icon: XCircle,
    color: "#ef4444",
    bg: "rgba(239,68,68,0.12)",
  },
];

const HistoryStats = ({ historyData }) => {
  const stats = historyData
    ? {
        totalCalls: historyData.filter((i) => i.type === "callHistory").length,
        completed: historyData.filter(
          (i) => i.type === "callHistory" && i.status === "completed"
        ).length,
        failed: historyData.filter(
          (i) => i.type === "callHistory" && i.status === "failed"
        ).length,
      }
    : { totalCalls: 0, completed: 0, failed: 0 };

  return (
    <div className="bg-card border border-border rounded-xl divide-x divide-border flex mb-6">
      {KPI.map(({ key, title, icon: Icon, color, bg }) => (
        <div key={key} className="flex items-center gap-3 flex-1 px-5 py-4">
          <div className="rounded-lg p-2 flex-shrink-0" style={{ background: bg }}>
            <Icon className="w-4 h-4" style={{ color }} />
          </div>
          <div>
            <p className="text-xs text-muted-foreground leading-none mb-1">{title}</p>
            <p className="text-xl font-bold text-card-foreground leading-none">
              {stats[key]}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HistoryStats;
