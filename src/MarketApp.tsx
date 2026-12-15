import { useEffect, useState } from "react";
import { CustomFooter } from "./components/shared/CustomFooter";
import { Marketheader } from "./market/components/MarketHeader";
import { MarketNav } from "./market/components/MarketNav";
import type { DateRange } from "react-day-picker";
import { subMonths } from "date-fns";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { IMarketstackResponse } from "./market/interfaces/IMarketstackResponse";
import { mockMarketstack } from "./mockup/Marketstack.data";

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

        {/* Charts */}
        <section className="mt-6 rounded-xl border border-border bg-card p-5">
          <h2 className="mb-4 text-sm uppercase tracking-widest text-muted-foreground">
            Precio de cierre
          </h2>
          <div className="h-80">
            <ResponsiveContainer>
              <AreaChart data={marketstackData}>
                <defs>
                  <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor="var(--primary)"
                      stopOpacity={0.4}
                    />
                    <stop
                      offset="100%"
                      stopColor="var(--primary)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis
                  dataKey="date"
                  stroke="var(--muted-foreground)"
                  fontSize={11}
                  tickFormatter={(d: string) => d.slice(5)}
                />
                <YAxis
                  stroke="var(--muted-foreground)"
                  fontSize={11}
                  domain={["auto", "auto"]}
                  width={60}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    color: "var(--foreground)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="close"
                  name="Cierre"
                  stroke="var(--primary)"
                  strokeWidth={2}
                  fill="url(#g)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Footer */}
        <CustomFooter FooterText="Datos de fin de día vía Marketstack · Proyecto de portafolio" />
      </div>
    </main>
  );
};
