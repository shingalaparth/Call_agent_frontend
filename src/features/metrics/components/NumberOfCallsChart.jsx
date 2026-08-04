import { ChartContainer, ChartTooltipContent } from "@/shared/ui/chart";
import { Skeleton } from "@/shared/ui/skeleton";
import { fetchNumberOfCallsData } from "@/features/metrics/store/metricsSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";

const config = {
  calls: { label: "Number of Calls", color: "var(--chart-2)" },
};

const NumberOfCallsChart = () => {
  const dispatch = useDispatch();
  const { data, loading } = useSelector(
    (state) => state.metrics.numberOfCallsData
  );

  useEffect(() => {
    dispatch(fetchNumberOfCallsData());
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
        <p className="text-sm text-muted-foreground">No call data available</p>
      </div>
    );
  }

  return (
    <ChartContainer config={config} className="min-h-[250px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="date"
            stroke="#aaa"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip content={<ChartTooltipContent nameKey="calls" />} />
          <Area
            type="monotone"
            dataKey="calls"
            stroke="#f59e0b"
            strokeWidth={2}
            fill="url(#areaGradient)"
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

export default NumberOfCallsChart;
