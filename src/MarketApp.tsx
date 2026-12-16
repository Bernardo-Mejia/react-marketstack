import { CustomFooter } from "./components/shared/CustomFooter";
import { Marketheader } from "./market/components/MarketHeader";
import { MarketNav } from "./market/components/MarketNav";

import { PriceChart } from "./market/components/PriceChart";
import { VolumeChart } from "./market/components/VolumeChart";
import { MarketStats } from "./market/components/MarketStats";
import { SessionsTable } from "./market/components/SessionsTable";
import { useMarket } from "./market/hooks/useMarket";

export const MarketApp = () => {
  const {
    symbols,
    dateRange,
    bars,
    handleSearch,
    handleSymbolClicked,
    handleDateSelected,
  } = useMarket();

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

        {/* Card */}
        <MarketStats bars={bars} />

        {/* Charts */}
        <PriceChart
          bars={bars}
          dataKey="close"
          label="Cierre"
          color="#a3e635"
        />

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <VolumeChart bars={bars} />
          <SessionsTable bars={bars} />
        </div>

        {/* Footer */}
        <CustomFooter FooterText="Datos de fin de día vía Marketstack · Proyecto de portafolio" />
      </div>
    </main>
  );
};
