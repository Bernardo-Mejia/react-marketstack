import { CustomDatePicker } from "@/components/shared/CustomDatePicker";
import { Button } from "@/components/ui/button";

interface Props {
  Symbols: string[];
  onPressSymbol: (symbol: string) => void;
}

export const MarketNav = ({ Symbols, onPressSymbol }: Props) => {
  const handleTermSelected = (symbol: string) => onPressSymbol(symbol);

  return (
    <>
      <nav className="mt-6 flex flex-wrap gap-2">
        <CustomDatePicker />
        {Symbols.map((sym) => (
          <Button onClick={() => handleTermSelected(sym)} key={sym}>
            {sym}
          </Button>
        ))}
      </nav>
    </>
  );
};
