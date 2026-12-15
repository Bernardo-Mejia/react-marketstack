import { CustomStatCard } from "@/components/shared/CustomStatCard";
import type { MarketstackData } from "../interfaces/IMarketstackResponse";

const fmt = (n: number) =>
  n.toLocaleString("es-MX", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export const MarketStats = ({ bars }: { bars: MarketstackData[] }) => {
  if (bars.length === 0) return null;

  const first = bars[0]; // el más antiguo
  const last = bars[bars.length - 1]; // el más reciente

  const max = Math.max(...bars.map((b) => b.high));
  const min = Math.min(...bars.map((b) => b.low));
  const avgVolume = bars.reduce((sum, b) => sum + b.volume, 0) / bars.length;
  const change = ((last.close - first.close) / first.close) * 100;
  const isUp = change >= 0;

  return (
    <section className="mt-8 grid gap-4 md:grid-cols-[2fr_1fr_1fr_1fr]">
      <div className="rounded-xl border border-border bg-card p-5">
        <p className="text-sm text-muted-foreground">
          {last.symbol} · cierre {last.date}
        </p>
        <p className="mt-1 text-4xl font-bold">${fmt(last.close)}</p>
        <p
          className={`mt-1 text-sm ${isUp ? "text-green-500" : "text-red-500"}`}
        >
          {isUp ? "▲" : "▼"} {fmt(Math.abs(change))}% en {bars.length} sesiones
        </p>
      </div>

      <CustomStatCard label="Máximo" value={`$${fmt(max)}`} />
      <CustomStatCard label="Mínimo" value={`$${fmt(min)}`} />
      <CustomStatCard
        label="Vol. promedio"
        value={`${(avgVolume / 1e6).toFixed(1)}M`}
      />
    </section>
  );
};
