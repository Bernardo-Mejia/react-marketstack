import { CustomDatePicker } from "@/components/shared/CustomDatePicker";
import { Button } from "@/components/ui/button";
import type { DateRange } from "react-day-picker";

interface Props {
  Symbols: string[];
  firstDate: DateRange | undefined;
  onPressSymbol: (symbol: string) => void;
  onDateSelected: (dateSelected: DateRange | undefined) => void;
}

export const MarketNav = ({
  Symbols,
  firstDate,
  onPressSymbol,
  onDateSelected,
}: Props) => {
  const handleTermSelected = (symbol: string) => onPressSymbol(symbol);
  const handleDateSelected = (dateSelected: DateRange | undefined) =>
    onDateSelected(dateSelected);

  return (
    <>
      <nav className="mt-6 flex flex-wrap gap-2">
        <CustomDatePicker
          firstDate={firstDate}
          onDateSelected={handleDateSelected}
          numberOfMonths={2}
        />
        {Symbols.map((sym) => (
          <Button onClick={() => handleTermSelected(sym)} key={sym}>
            {sym}
          </Button>
        ))}
      </nav>
    </>
  );
};
