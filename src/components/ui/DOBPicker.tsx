"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

type Props<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  error?: string;
};

type DOBPickerUIProps = {
  value: Date;
  onChange: (date?: Date) => void;
  error?: string;
};

export function DOBPicker<T extends FieldValues>({
  name,
  control,
  error,
}: Props<T>) {
  // const [date, setDate] = React.useState<Date | undefined>(undefined);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <DOBPickerUI
          value={field.value}
          error={error}
          onChange={field.onChange}
        />
      )}
    ></Controller>
  );
}

function DOBPickerUI({ onChange, value, error }: DOBPickerUIProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <Field className="w-full">
      <FieldLabel required={true} htmlFor="date">
        Date of birth
      </FieldLabel>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            id="date"
            className="justify-start font-normal"
          >
            {value ? value.toLocaleDateString() : "Select date"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
          <Calendar
            mode="single"
            selected={value}
            disabled={(day) => day > new Date()}
            defaultMonth={value}
            captionLayout="dropdown"
            onSelect={(date) => {
              onChange(date);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
      <FieldError>{error}</FieldError>
    </Field>
  );
}
