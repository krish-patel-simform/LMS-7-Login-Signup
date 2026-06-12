import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  label: string;
  placeholder: string;
  error?: string;
};

export function FieldTextarea({ label, placeholder, error }: Props) {
  return (
    <FieldSet className="w-full max-w-xs">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor={label}>{label}</FieldLabel>
          <Textarea id={label} placeholder={placeholder} rows={4} />
          <FieldDescription>{error}</FieldDescription>
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}
