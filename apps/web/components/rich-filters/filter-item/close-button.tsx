import { observer } from "mobx-react";
// plandy imports
import { Icon } from "@makeplandy/propel/components/icon";
import { IconPill } from "@makeplandy/propel/components/pill";
import { CloseOutline } from "@makeplandy/propel/icons";
import { useTranslation } from "@plandy/i18n";
import type { IFilterInstance } from "@plandy/shared-state";
import type { TExternalFilter, TFilterProperty } from "@plandy/types";

interface FilterItemCloseButtonProps<P extends TFilterProperty, E extends TExternalFilter> {
  conditionId: string;
  filter: IFilterInstance<P, E>;
}

export const FilterItemCloseButton = observer(function FilterItemCloseButton<
  P extends TFilterProperty,
  E extends TExternalFilter,
>(props: FilterItemCloseButtonProps<P, E>) {
  const { conditionId, filter } = props;
  // plandy hooks
  const { t } = useTranslation();

  const handleRemoveFilter = () => {
    filter.removeCondition(conditionId);
  };

  return (
    <IconPill
      onClick={handleRemoveFilter}
      aria-label={t("rich_filters.filter_item.remove")}
      icon={<Icon icon={CloseOutline} />}
    />
  );
});
