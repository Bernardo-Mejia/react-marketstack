import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { addDays, format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { type DateRange } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useState } from "react";

export const Marketheader = () => {
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(new Date().getFullYear(), 0, 20),
    to: addDays(new Date(new Date().getFullYear(), 0, 20), 20),
  });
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
        <Field className="mx-auto w-60">
          {/* <FieldLabel htmlFor="date-picker-range">Date Picker Range</FieldLabel> */}
          <Popover>
            <PopoverTrigger
              render={
                <Button
                  variant="outline"
                  id="date-picker-range"
                  className="justify-start px-2.5 font-normal"
                >
                  <CalendarIcon data-icon="inline-start" />
                  {date?.from ? (
                    date.to ? (
                      <>
                        {format(date.from, "LLL dd, y")} -{" "}
                        {format(date.to, "LLL dd, y")}
                      </>
                    ) : (
                      format(date.from, "LLL dd, y")
                    )
                  ) : (
                    <span>Pick a date</span>
                  )}
                </Button>
              }
            />
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="range"
                defaultMonth={date?.from}
                selected={date}
                onSelect={setDate}
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>
        </Field>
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
