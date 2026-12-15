import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface Props {
  onQuery: (query: string) => void;
}

export const Marketheader = ({ onQuery }: Props) => {
  const [query, setQuery] = useState<string>("");

  const handleSearch = () => {
    if (!query || query === "") return;
    onQuery(query.toUpperCase());
    setQuery("");
  };

  const handleKeyDown = (event: { key: string }) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <header className="flex flex-col gap-6 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-primary">
          ● Marketstack API
        </p>
        <h1 className="mt-2 font-display text-5xl font-bold tracking-tight">
          Panel bursátil
        </h1>
      </div>
      <div className="flex gap-2">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Símbolo, ej. META"
          aria-label="Buscar símbolo"
          className="w-48 rounded-md border border-input bg-card px-3 py-2 text-sm uppercase outline-hidden focus:border-primary"
        />
        <Button
          onClick={handleSearch}
          className="rounded-md bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
        >
          Ver
        </Button>
      </div>
    </header>
  );
};
