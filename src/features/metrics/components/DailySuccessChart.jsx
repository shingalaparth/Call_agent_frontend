import { ChartContainer, ChartTooltipContent } from "@/shared/ui/chart";
import { Skeleton } from "@/shared/ui/skeleton";
import { fetchDayOfWeekSuccessData } from "@/features/metrics/store/metricsSlice";
import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Area,
  AreaChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";

const config = {
  successCount: { label: "Success", color: "#22c55e" },
  totalCalls: { label: "Total Calls", color: "#f59e0b" },
  successRatePercent: { label: "Success Rate", color: "#8b5cf6" },
};

const DailySuccessChart = () => {
  const dispatch = useDispatch();
  const { data, loading } = useSelector(
    (state) => state.metrics.dayOfWeekSuccessData
  );

  useEffect(() => {
    dispatch(fetchDayOfWeekSuccessData());
  }, [dispatch]);

  // Calculate success rate scaled to max calls
  const chartData = useMemo(() => {
    if (!data || data.length === 0) return [];
    const maxCalls = Math.max(...data.map((item) => item.totalCalls));
    return data.map((item) => {
      const successRatePercent =
        item.totalCalls > 0
          ? ((item.successCount / item.totalCalls) * 100).toFixed(1) + "%"
          : "0%";
      return {
        ...item,
        successRate:
          item.totalCalls > 0
            ? (maxCalls * item.successCount) / item.totalCalls
            : 0,
        successRatePercent,
      };
    });
  }, [data]);

  if (loading) {
    return (
      <div className="min-h-[300px] w-full">
        <Skeleton className="h-[300px] w-full" />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="min-h-[300px] w-full flex items-center justify-center">
        <p className="text-sm text-muted-foreground">
          No day of week success data available
        </p>
      </div>
    );
  }

  return (
    <ChartContainer config={config} className="min-h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient
              id="dailyTotalCallsGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
            </linearGradient>
            <linearGradient
              id="dailySuccessGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="day"
            stroke="#aaa"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="#aaa"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            content={({ active, payload, label }) => {
              if (!active || !payload) return null;
              const filteredPayload = payload.filter(
                (item) => item.dataKey !== "successRate"
              );
              return (
                <ChartTooltipContent
                  active={active}
                  payload={filteredPayload}
                  label={label}
                  nameKey="name"
                />
              );
            }}
          />
          <Legend />
          <Area
            type="monotone"
            dataKey="totalCalls"
            name="Total Calls"
            stroke="#f59e0b"
            strokeWidth={2}
            fill="url(#dailyTotalCallsGradient)"
          />
          <Area
            type="monotone"
            dataKey="successCount"
            name="Success"
            stroke="#22c55e"
            strokeWidth={2}
            fill="url(#dailySuccessGradient)"
          />
          <Line
            type="monotone"
            dataKey="successRate"
            stroke="#8b5cf6"
            strokeWidth={2}
            dot={false}
            legendType="none"
            isAnimationActive={false}
          />
          <Line
            type="monotone"
            dataKey="successRatePercent"
            name="Success Rate"
            stroke="transparent"
            strokeWidth={0}
            dot={false}
            legendType="line"
            activeDot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

export default DailySuccessChart;
