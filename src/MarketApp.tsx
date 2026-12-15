import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
// import {
//   Area,
//   AreaChart,
//   Bar,
//   BarChart,
//   CartesianGrid,
//   ResponsiveContainer,
//   Tooltip,
//   XAxis,
//   YAxis,
// } from "recharts";

const SYMBOLS = ["AAPL", "MSFT", "NVDA", "TSLA", "AMZN", "GOOGL"];

export const MarketApp = () => {
  // return <h1>Primeros pasos</h1>;
  return (
    <main className="min-h-screen bg-background text-foreground font-mono">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <header className="flex flex-col gap-6 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">
              ● Marketstack API
            </p>
            <h1 className="mt-2 font-display text-5xl font-bold tracking-tight">
              Panel bursátil
            </h1>
          </div>
          <form className="flex gap-2">
            <Input
              placeholder="Símbolo, ej. META"
              aria-label="Buscar símbolo"
              className="w-48 rounded-md border border-input bg-card px-3 py-2 text-sm uppercase outline-hidden focus:border-primary"
            />
            <Button className="rounded-md bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">
              Ver
            </Button>
          </form>
        </header>

        <nav className="mt-6 flex flex-wrap gap-2">
          {SYMBOLS.map((sym) => (
            <Button
              key={sym}
              // className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${sym === data.symbol ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}
            >
              {sym}
            </Button>
          ))}
        </nav>

        <footer className="mt-10 text-xs text-muted-foreground">
          Datos de fin de día vía Marketstack · Proyecto de portafolio
        </footer>
      </div>
    </main>
  );
};
