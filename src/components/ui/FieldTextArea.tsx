import {
  Field,
  FieldError,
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

export function FieldTextarea({ label, placeholder, error, ...rest }: Props) {
  return (
    <FieldSet className="w-full">
      <FieldGroup>
        <Field>
          <FieldLabel required={true} htmlFor={label}>
            {label}
          </FieldLabel>
          <Textarea id={label} placeholder={placeholder} rows={4} {...rest} />
          <FieldError>{error}</FieldError>
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}
