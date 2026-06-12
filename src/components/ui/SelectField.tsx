import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Field, FieldError, FieldLabel } from "./field";

export type Option = {
  value: string;
  label: string;
};

type Props = {
  options: Option[];
  label: string;
  placeholder: string;
  error?: string;
};

export function SelectField({ label, options, placeholder, error }: Props) {
  return (
    <Field>
      <FieldLabel>{label}</FieldLabel>
      <Select>
        <SelectTrigger className="w-full max-w-48">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>{label}</SelectLabel>
            {options.map((option) => (
              <SelectItem value={option.value}>{option.label}</SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <FieldError>{error}</FieldError>
    </Field>
  );
}
