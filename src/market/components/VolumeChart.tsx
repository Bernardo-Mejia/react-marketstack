import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { MarketstackData } from "../interfaces/IMarketstackResponse";

// const config: ChartConfig = {
//   close: { label: "Cierre", color: "#a3e635" },
// };

interface Props {
  bars: MarketstackData[];
  dataKey: "open" | "high" | "low" | "close";
  label: string;
  color: string;
}

export const VolumeChart = ({ bars, dataKey, label, color }: Props) => {
  const config: ChartConfig = { [dataKey]: { label, color } };
  const colorVar = `var(--color-${dataKey})`;
  return (
    <ChartContainer config={config} className="aspect-auto h-56 w-full">
      <BarChart data={bars}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="date" tickFormatter={(d: string) => d.slice(5)} />
        <YAxis
          width={60}
          tickFormatter={(d: number) => `${(d / 1e6).toFixed(0)}M`}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey={dataKey} fill={colorVar} radius={2} />
      </BarChart>
    </ChartContainer>
  );
};
