import { useMemo } from "react";
import { useSelector } from "react-redux";
import { Clock, Phone, TrendingUp } from "lucide-react";
import AverageCallDurationChart from "@/features/metrics/components/AverageCallDurationChart";
import ChartCard from "@/features/metrics/components/ChartCard";
import DailySuccessChart from "@/features/metrics/components/DailySuccessChart";
import HourlySuccessChart from "@/features/metrics/components/HourlySuccessChart";
import NumberOfCallsChart from "@/features/metrics/components/NumberOfCallsChart";
import TotalCallMinutesChart from "@/features/metrics/components/TotalCallMinutesChart";

const KPI_CARDS = [
  {
    key: "calls",
    title: "Total Calls",
    icon: Phone,
    bg: "rgba(99,102,241,0.12)",
    color: "#6366f1",
  },
  {
    key: "minutes",
    title: "Total Minutes",
    icon: Clock,
    bg: "rgba(34,197,94,0.12)",
    color: "#22c55e",
  },
  {
    key: "avg",
    title: "Avg. Min / Call",
    icon: TrendingUp,
    bg: "rgba(245,158,11,0.12)",
    color: "#f59e0b",
  },
];

const MetricsPage = () => {
  const { data: callsData } = useSelector(
    (state) => state.metrics.numberOfCallsData
  );
  const { data: minutesData } = useSelector(
    (state) => state.metrics.totalCallMinutesData
  );

  const stats = useMemo(() => {
    const totalCalls = callsData?.reduce((sum, d) => sum + (d.calls ?? 0), 0) ?? 0;
    const totalMinutes = minutesData?.reduce((sum, d) => sum + (d.minutes ?? 0), 0) ?? 0;
    const avg = totalCalls > 0 ? (totalMinutes / totalCalls).toFixed(1) : "—";
    return {
      calls: totalCalls.toLocaleString(),
      minutes: Math.round(totalMinutes).toLocaleString(),
      avg,
    };
  }, [callsData, minutesData]);

  return (
    <div className="h-full overflow-y-auto space-y-8 pb-8">
      {/* ---- Page Header ---- */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Track call performance and trends across your workspace
        </p>
      </div>

      {/* ---- KPI Cards ---- */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {KPI_CARDS.map(({ key, title, icon: Icon, bg, color }) => (
          <div
            key={key}
            className="bg-card border border-border rounded-xl p-5 flex items-center gap-4"
          >
            <div
              className="rounded-lg p-3 flex-shrink-0"
              style={{ background: bg }}
            >
              <Icon className="w-5 h-5" style={{ color }} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{title}</p>
              <p className="text-2xl font-bold text-card-foreground">
                {stats[key]}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ---- Trend Charts ---- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="Number of Calls"
          description="Daily call volume over the selected period"
        >
          <NumberOfCallsChart />
        </ChartCard>
        <ChartCard
          title="Total Call Minutes"
          description="Total minutes spent on calls per day"
        >
          <TotalCallMinutesChart />
        </ChartCard>
      </div>

      {/* ---- Call Analysis ---- */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">
          Call Analysis
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <ChartCard
            title="Avg. Duration by Assistant"
            description="Average call duration per assistant over time"
          >
            <AverageCallDurationChart />
          </ChartCard>
          <ChartCard
            title="Hourly Success"
            description="Call volume and success rate by hour of day"
          >
            <HourlySuccessChart />
          </ChartCard>
          <ChartCard
            title="Day-of-Week Success"
            description="Call volume and success rate by day of week"
          >
            <DailySuccessChart />
          </ChartCard>
        </div>
      </div>
    </div>
  );
};

export default MetricsPage;
