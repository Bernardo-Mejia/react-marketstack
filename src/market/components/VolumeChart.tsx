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
  label?: string;
  color?: string;
}

export const VolumeChart = ({
  bars,
  label = "Volumen",
  color = "#3541e6",
}: Props) => {
  const config: ChartConfig = { volume: { label, color } };
  return (
    <section className="mt-6 rounded-xl border border-border bg-card p-5">
      <h2 className="mb-4 text-sm uppercase tracking-widest text-muted-foreground">
        {label}
      </h2>
      <ChartContainer config={config} className="aspect-auto h-56 w-full">
        <BarChart data={bars}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="date" tickFormatter={(d: string) => d.slice(5)} />
          <YAxis
            width={60}
            tickFormatter={(d: number) => `${(d / 1e6).toFixed(0)}M`}
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="volume" fill="var(--color-volume)" radius={2} />
        </BarChart>
      </ChartContainer>
    </section>
  );
};
