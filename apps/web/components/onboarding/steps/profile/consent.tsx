import { Checkbox } from "@makeplandy/propel/components/checkbox";

type Props = {
  isChecked: boolean;
  handleChange: (checked: boolean) => void;
};

export function MarketingConsent({ isChecked, handleChange }: Props) {
  return (
    <div className="flex w-full justify-center">
      <Checkbox
        label="I agree to Plandy marketing communications"
        checked={isChecked}
        onCheckedChange={(checked) => handleChange(checked)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            handleChange(!isChecked);
          }
        }}
      />
    </div>
  );
}
