import { observer } from "mobx-react";
// plandy imports
import { CYCLE_STATUS } from "@plandy/constants";
import { useTranslation } from "@plandy/i18n";
import { cn } from "@plandy/utils";
import { RemovableChip } from "@/components/common/removable-chip";

type Props = {
  handleRemove: (val: string) => void;
  values: string[];
  editable: boolean | undefined;
};

export const AppliedStatusFilters = observer(function AppliedStatusFilters(props: Props) {
  const { handleRemove, values, editable } = props;
  const { t } = useTranslation();

  return (
    <>
      {values.map((status) => {
        const statusDetails = CYCLE_STATUS.find((s) => s.value === status);
        const statusLabel = statusDetails ? t(statusDetails.i18n_title) : "";
        return (
          <RemovableChip
            key={status}
            variant="soft"
            label={statusLabel}
            ariaLabel={statusLabel}
            className={cn(statusDetails?.bgColor, statusDetails?.textColor)}
            onRemove={editable ? () => handleRemove(status) : undefined}
          />
        );
      })}
    </>
  );
});
