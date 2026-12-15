import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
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

export const PriceChart = ({ bars, dataKey, label, color }: Props) => {
  const config: ChartConfig = { [dataKey]: { label, color } };
  const colorVar = `var(--color-${dataKey})`;
  return (
    <ChartContainer config={config} className="aspect-auto h-80 w-full">
      <AreaChart data={bars}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="date" tickFormatter={(d: string) => d.slice(5)} />
        <YAxis domain={["auto", "auto"]} width={60} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Area
          type="monotone"
          dataKey={dataKey}
          stroke={colorVar}
          fill={colorVar}
          fillOpacity={0.2}
        />
      </AreaChart>
    </ChartContainer>
  );
};
