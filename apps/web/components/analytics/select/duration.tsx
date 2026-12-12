// react
import React from "react";
import { CalendarOutline } from "@makeplandy/propel/icons";
// plandy package imports
import { ANALYTICS_DURATION_FILTER_OPTIONS } from "@plandy/constants";
import { useTranslation } from "@plandy/i18n";
import { Select } from "@plandy/blocks/select";

type TDurationOption = (typeof ANALYTICS_DURATION_FILTER_OPTIONS)[number];

type Props = {
  value: string | null;
  onChange: (val: TDurationOption["value"]) => void;
  placeholder?: string;
};

const getDurationOption = (value: string | null) =>
  ANALYTICS_DURATION_FILTER_OPTIONS.find((option) => option.value === value) ?? null;

function DurationDropdown({ placeholder = "Duration", onChange, value }: Props) {
  useTranslation();

  // derived values
  const selectedOption = getDurationOption(value);

  return (
    <Select<TDurationOption>
      getValues={() => [...ANALYTICS_DURATION_FILTER_OPTIONS]}
      value={selectedOption}
      onChange={(val) => {
        const option = getDurationOption(val);
        if (option) onChange(option.value);
      }}
      getOptionValue={(option) => option.value}
      getOptionLabel={(option) => option.name}
      pinSelected={false}
    >
      <Select.Trigger<TDurationOption> variant="select-md" prependIcon={<CalendarOutline aria-hidden="true" />}>
        {(selected) => <span className="truncate">{selected[0]?.name ?? placeholder}</span>}
      </Select.Trigger>
    </Select>
  );
}

export default DurationDropdown;
