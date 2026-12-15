import { CustomFooter } from "./components/shared/CustomFooter";
import { Marketheader } from "./market/components/MarketHeader";
import { MarketNav } from "./market/components/MarketNav";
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

const SYMBOLS: string[] = ["AAPL", "MSFT", "NVDA", "TSLA", "AMZN", "GOOGL"];

export const MarketApp = () => {
  // return <h1>Primeros pasos</h1>;
  return (
    <main className="min-h-screen bg-background text-foreground font-mono">
      <div className="mx-auto max-w-6xl px-5 py-10">
        {/* Header */}
        <Marketheader />

        {/* Navbar */}
        <MarketNav Symbols={SYMBOLS} />

        {/* Footer */}
        <CustomFooter FooterText="Datos de fin de día vía Marketstack · Proyecto de portafolio" />
      </div>
    </main>
  );
};
