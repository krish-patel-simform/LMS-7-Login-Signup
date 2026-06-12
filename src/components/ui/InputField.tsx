import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type Props = {
  error?: string;
  type: "text" | "checkbox" | "date" | "email" | "number" | "password";
  label: string;
  placeholder?: string;
};

export function InputField({
  error,
  label,
  type,
  placeholder,
  ...rest
}: Props) {
  return (
    <Field>
      <FieldLabel htmlFor={label}>{label}</FieldLabel>
      <Input id={label} type={type} placeholder={placeholder} {...rest} />
      <FieldError>{error}</FieldError>
    </Field>
  );
}
