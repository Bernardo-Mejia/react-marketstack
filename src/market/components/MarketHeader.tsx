import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const Marketheader = () => {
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
      <form className="flex gap-2">
        <Input
          placeholder="Símbolo, ej. META"
          aria-label="Buscar símbolo"
          className="w-48 rounded-md border border-input bg-card px-3 py-2 text-sm uppercase outline-hidden focus:border-primary"
        />
        <Button className="rounded-md bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">
          Ver
        </Button>
      </form>
    </header>
  );
};
