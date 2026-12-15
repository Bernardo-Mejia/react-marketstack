import { Button } from "@/components/ui/button";

interface Props {
  Symbols: string[];
}

export const MarketNav = ({ Symbols }: Props) => {
  return (
    <nav className="mt-6 flex flex-wrap gap-2">
      {Symbols.map((sym) => (
        <Button key={sym}>{sym}</Button>
      ))}
    </nav>
  );
};
