import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/shared/ui/chart";
import { Skeleton } from "@/shared/ui/skeleton";
import { fetchAverageCallDurationData } from "@/features/metrics/store/metricsSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

const generateColors = (assistantNames) => {
  const colors = [
    "hsl(270, 80%, 60%)", // Purple
    "hsl(200, 80%, 60%)", // Blue
    "hsl(120, 80%, 60%)", // Green
    "hsl(0, 80%, 60%)", // Red
    "hsl(50, 80%, 60%)", // Yellow
    "hsl(300, 80%, 60%)", // Magenta
  ];

  const config = {};
  assistantNames.forEach((name, index) => {
    config[name] = {
      label: name,
      color: colors[index % colors.length],
    };
  });

  return config;
};

const AverageCallDurationChart = () => {
  const dispatch = useDispatch();
  const { data, loading } = useSelector(
    (state) => state.metrics.averageCallDurationData
  );

  useEffect(() => {
    dispatch(fetchAverageCallDurationData());
  }, [dispatch]);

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
        <p className="text-muted-foreground">
          No average call duration data available
        </p>
      </div>
    );
  }

  // Get all assistant names from the data (excluding 'date' key)
  const assistantNames =
    data.length > 0 ? Object.keys(data[0]).filter((key) => key !== "date") : [];

  const config = generateColors(assistantNames);

  return (
    <ChartContainer config={config} className="min-h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
        >
          <XAxis
            dataKey="date"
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
            unit=" min"
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          {assistantNames.map((assistantName) => (
            <Line
              key={assistantName}
              dataKey={assistantName}
              type="monotone"
              stroke={config[assistantName].color}
              strokeWidth={2}
              dot={{ fill: config[assistantName].color, strokeWidth: 2, r: 3 }}
              activeDot={{
                r: 5,
                stroke: config[assistantName].color,
                strokeWidth: 2,
              }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

export default AverageCallDurationChart;
