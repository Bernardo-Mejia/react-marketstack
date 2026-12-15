import { useState } from "react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { type DateRange } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import { Field } from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { subMonths } from "date-fns";

interface Props {
  numberOfMonths: number;
  onDateSelected: (date: DateRange | undefined) => void;
}

const hoy = new Date();
const currentData: DateRange | undefined = {
  from: subMonths(hoy, 1),
  to: hoy,
};

export const CustomDatePicker = ({ numberOfMonths, onDateSelected }: Props) => {
  const [date, setDate] = useState<DateRange | undefined>(() => {
    onDateSelected(currentData);
    return currentData;
  });

  const handleDateSelected = (dateSelected: DateRange | undefined) => {
    setDate(dateSelected);
    onDateSelected(dateSelected);
  };

  return (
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
            onSelect={handleDateSelected}
            numberOfMonths={numberOfMonths}
          />
        </PopoverContent>
      </Popover>
    </Field>
  );
};
