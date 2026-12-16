import { useEffect, useState } from "react";

import type { DateRange } from "react-day-picker";
import { format, subMonths } from "date-fns";
import type {
  IMarketstackResponse,
  MarketstackData,
} from "../interfaces/IMarketstackResponse";
import { getMarketstatsByQuery } from "../services/get-marketstats-by-query.actions";
import { mockMarketstack } from "@/mockup/Marketstack.data";

const SYMBOLS: string[] = ["AAPL", "MSFT", "NVDA", "TSLA", "AMZN", "GOOGL"];

export const useMarket = () => {
  const [symbols, setSymbols] = useState<string[]>(SYMBOLS);
  const [selectedSymbol, setSelectedSymbol] = useState<string>(SYMBOLS[0]);
  const [dateRange, setDateRange] = useState<DateRange | undefined>(() => {
    const hoy = new Date();
    return { from: subMonths(hoy, 1), to: hoy };
  });
  const [marketstackData, setMarketstackData] = useState<MarketstackData[]>();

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

  const getMarketStatsData = async (dateFrom: string, dateTo: string) => {
    const response: MarketstackData[] = await getMarketstatsByQuery(
      selectedSymbol,
      dateFrom,
      dateTo,
    );
    if (!response) return;

    setMarketstackData(response);
  };

  useEffect(() => {
    if (!dateRange?.from || !dateRange?.to) return;
    const dateFrom = format(dateRange.from, "yyyy-MM-dd");
    const dateTo = format(dateRange.to, "yyyy-MM-dd");
    getMarketStatsData(dateFrom, dateTo);
  }, [selectedSymbol, dateRange]);

  const bars = (marketstackData ?? [])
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
