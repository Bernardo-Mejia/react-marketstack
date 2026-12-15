import { useState } from "react";
import { CustomFooter } from "./components/shared/CustomFooter";
import { Marketheader } from "./market/components/MarketHeader";
import { MarketNav } from "./market/components/MarketNav";
import type { DateRange } from "react-day-picker";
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
  const [symbols, setSymbols] = useState<string[]>(SYMBOLS);

  const handleSearch = (query: string) => {
    console.log(query);
    if (query.length === 0 || symbols.includes(query)) return;

    setSymbols([query, ...symbols].splice(0, 6));
  };

  const handleDateSelected = (dateSelected: DateRange | undefined) => {
    console.log(dateSelected);
  };

  const handleSymbolClicked = (symbol: string) => {
    console.log(symbol);
  };

  // return <h1>Primeros pasos</h1>;
  return (
    <main className="min-h-screen bg-background text-foreground font-mono">
      <div className="mx-auto max-w-6xl px-5 py-10">
        {/* Header */}
        <Marketheader onQuery={handleSearch} />

        {/* Navbar */}
        <MarketNav
          Symbols={symbols}
          onPressSymbol={handleSymbolClicked}
          onDateSelected={handleDateSelected}
        />

        {/* Footer */}
        <CustomFooter FooterText="Datos de fin de día vía Marketstack · Proyecto de portafolio" />
      </div>
    </main>
  );
};
