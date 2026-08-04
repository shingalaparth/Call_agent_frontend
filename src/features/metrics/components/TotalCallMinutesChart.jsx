import { ChartContainer, ChartTooltipContent } from "@/shared/ui/chart";
import { Skeleton } from "@/shared/ui/skeleton";
import { fetchTotalCallMinutesData } from "@/features/metrics/store/metricsSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";

const config = {
  minutes: { label: "Call Minutes", color: "var(--chart-1)" },
};

const TotalCallMinutesChart = () => {
  const dispatch = useDispatch();
  const { data, loading } = useSelector(
    (state) => state.metrics.totalCallMinutesData
  );

  useEffect(() => {
    dispatch(fetchTotalCallMinutesData());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="min-h-[250px] w-full">
        <Skeleton className="h-[250px] w-full" />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="min-h-[250px] w-full flex items-center justify-center">
        <p className="text-muted-foreground">No call minutes data available</p>
      </div>
    );
  }

  return (
    <ChartContainer config={config} className="min-h-[250px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="gradientMinutes" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.4} />
              <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="date"
            stroke="#aaa"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip content={<ChartTooltipContent nameKey="minutes" />} />
          <Area
            dataKey="minutes"
            type="monotone"
            stroke="var(--chart-1)"
            fill="url(#gradientMinutes)"
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

export default TotalCallMinutesChart;
