import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";

type Props = {
  label: string;
};

export function CheckboxField({ label, ...rest }: Props) {
  return (
    <FieldGroup className="mx-auto w-56">
      <Field orientation="horizontal">
        <Checkbox
          {...rest}
          id="terms-checkbox-basic"
          name="terms-checkbox-basic"
        />
        <FieldLabel htmlFor="terms-checkbox-basic">{label}</FieldLabel>
      </Field>
    </FieldGroup>
  );
}
