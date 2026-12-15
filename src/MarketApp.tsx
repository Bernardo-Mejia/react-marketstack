import { useEffect, useState } from "react";
import { CustomFooter } from "./components/shared/CustomFooter";
import { Marketheader } from "./market/components/MarketHeader";
import { MarketNav } from "./market/components/MarketNav";
import type { DateRange } from "react-day-picker";
import { subMonths } from "date-fns";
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
import type {
  IMarketstackResponse,
  MarketstackData,
} from "./market/interfaces/IMarketstackResponse";
import { mockMarketstack } from "./mockup/Marketstack.data";
import { PriceChart } from "./market/components/PriceChart";

const SYMBOLS: string[] = ["AAPL", "MSFT", "NVDA", "TSLA", "AMZN", "GOOGL"];

export const MarketApp = () => {
  const [symbols, setSymbols] = useState<string[]>(SYMBOLS);
  const [selectedSymbol, setSelectedSymbol] = useState<string>(SYMBOLS[0]);
  const [dateRange, setDateRange] = useState<DateRange | undefined>(() => {
    const hoy = new Date();
    return { from: subMonths(hoy, 1), to: hoy };
  });
  const [marketstackData, setMarketstackData] =
    useState<IMarketstackResponse[]>();
  const [bars, setBars] = useState<MarketstackData[]>([]);
  const handleSearch = (query: string) => {
    if (query.length === 0 || symbols.includes(query)) return;

    setSymbols([query, ...symbols].splice(0, 6));
    setSelectedSymbol(query);
  };

  const handleDateSelected = (dateSelected: DateRange | undefined) => {
    setDateRange(dateSelected);
  };

  const handleSymbolClicked = (symbol: string) => {
    setSelectedSymbol(symbol);
  };

  useEffect(() => {
    setMarketstackData([]);
    console.log("Consultaría:", selectedSymbol, dateRange);
    setMarketstackData(mockMarketstack);
    setBars(
      (marketstackData?.[0]?.data ?? [])
        .map((b) => ({ ...b, date: b.date.slice(0, 10) })) // "2026-12-14"
        .reverse(),
    );
  }, [selectedSymbol, dateRange]);

  // return <h1>Primeros pasos</h1>;
  return (
    <main className="min-h-screen bg-background text-foreground font-mono">
      <div className="mx-auto max-w-6xl px-5 py-10">
        {/* Header */}
        <Marketheader onQuery={handleSearch} />

        {/* Navbar */}
        <MarketNav
          Symbols={symbols}
          firstDate={dateRange}
          onPressSymbol={handleSymbolClicked}
          onDateSelected={handleDateSelected}
        />

        {/* TODO: Charts */}
        <PriceChart
          bars={bars}
          config={{ close: { label: "Cierre", color: "#a3e635" } }}
        />
        <PriceChart
          bars={bars}
          config={{ open: { label: "Apertura", color: "#a3e635" } }}
        />

        {/* Footer */}
        <CustomFooter FooterText="Datos de fin de día vía Marketstack · Proyecto de portafolio" />
      </div>
    </main>
  );
};
