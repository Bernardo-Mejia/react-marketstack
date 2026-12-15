import { useState } from "react";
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

interface Props {
  Symbols: string[];
  onPressSymbol: (symbol: string) => void;
}

export const MarketNav = ({ Symbols, onPressSymbol }: Props) => {
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(new Date().getFullYear(), 0, 20),
    to: addDays(new Date(new Date().getFullYear(), 0, 20), 20),
  });

  const handleTermSelected = (symbol: string) => onPressSymbol(symbol);

  return (
    <>
      <nav className="mt-6 flex flex-wrap gap-2">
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

        {Symbols.map((sym) => (
          <Button onClick={() => handleTermSelected(sym)} key={sym}>
            {sym}
          </Button>
        ))}
      </nav>
    </>
  );
};
