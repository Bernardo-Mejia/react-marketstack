import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { MarketstackData } from "../interfaces/IMarketstackResponse";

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
    <section className="mt-6 rounded-xl border border-border bg-card p-5">
      <h2 className="mb-4 text-sm uppercase tracking-widest text-muted-foreground">
        {label}
      </h2>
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
    </section>
  );
};
