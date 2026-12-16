import { useEffect, useState } from "react";

import type { DateRange } from "react-day-picker";
import { subMonths } from "date-fns";
import type { IMarketstackResponse } from "../interfaces/IMarketstackResponse";
import { mockMarketstack } from "@/mockup/Marketstack.data";

const SYMBOLS: string[] = ["AAPL", "MSFT", "NVDA", "TSLA", "AMZN", "GOOGL"];

export const useMarket = () => {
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
    console.log("Consultaría:", selectedSymbol, dateRange);
    setMarketstackData(mockMarketstack);
  }, [selectedSymbol, dateRange]);

  const bars = (marketstackData?.[0]?.data ?? [])
    .map((b) => ({ ...b, date: b.date.slice(0, 10) }))
    .reverse();

  return {
    symbols,
    dateRange,
    bars,
    handleSearch,
    handleSymbolClicked,
    handleDateSelected,
  };
};
