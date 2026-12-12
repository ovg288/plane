import { memo } from "react";
import { SortAscendingOutline, SortDescendingOutline } from "@makeplandy/propel/icons";
// plandy package imports
import { E_SORT_ORDER } from "@plandy/constants";
import { useTranslation } from "@plandy/i18n";
import { IconButton } from "@makeplandy/propel/components/icon-button";
import { Icon } from "@makeplandy/propel/components/icon";

export type TActivitySortRoot = {
  sortOrder: E_SORT_ORDER;
  toggleSort: () => void;
};
export const ActivitySortRoot = memo(function ActivitySortRoot(props: TActivitySortRoot) {
  const { t } = useTranslation();
  const SortIcon = props.sortOrder === E_SORT_ORDER.ASC ? SortAscendingOutline : SortDescendingOutline;
  return (
    <IconButton
      variant="tertiary"
      size="md"
      icon={<Icon icon={SortIcon} />}
      aria-label={t("common.sort.label")}
      onClick={props.toggleSort}
    />
  );
});

ActivitySortRoot.displayName = "ActivitySortRoot";
