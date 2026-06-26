import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

type CheckboxUIProps = {
  label: string;
  error?: string;
  checked?: boolean;
  onCheckedChange: (checked: boolean | "indeterminate") => void;
};

type CheckboxFieldProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  error?: string;
};

export function CheckboxField<T extends FieldValues>({
  control,
  name,
  label,
  error,
}: CheckboxFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <CheckboxUI
          checked={field.value ?? false}
          onCheckedChange={(checked) => field.onChange(checked === true)}
          label={label}
          error={error}
        />
      )}
    />
  );
}

function CheckboxUI({
  checked,
  onCheckedChange,
  label,
  error,
}: CheckboxUIProps) {
  return (
    <FieldGroup className="">
      <Field orientation="horizontal">
        <Checkbox
          id="terms-checkbox-basic"
          checked={checked}
          onCheckedChange={onCheckedChange}
        />

        <FieldLabel required={true} htmlFor="terms-checkbox-basic">
          {label}
        </FieldLabel>

        <FieldError>{error}</FieldError>
      </Field>
    </FieldGroup>
  );
}
