import { observer } from "mobx-react";
// plandy imports
import { ENotificationFilterType, FILTER_TYPE_OPTIONS } from "@plandy/constants";
import { useTranslation } from "@plandy/i18n";
import { Icon } from "@makeplandy/propel/components/icon";
import { Pill } from "@makeplandy/propel/components/pill";
import { CloseOutline } from "@makeplandy/propel/icons";
import { Header, EHeaderVariant } from "@plandy/blocks/layout";
// hooks
import { useWorkspaceNotifications } from "@/hooks/store/notifications";

type TAppliedFilters = {
  workspaceSlug: string;
};

export const AppliedFilters = observer(function AppliedFilters(props: TAppliedFilters) {
  const { workspaceSlug } = props;
  // hooks
  const { filters, updateFilters } = useWorkspaceNotifications();
  const { t } = useTranslation();
  // derived values
  const isFiltersEnabled = Object.entries(filters.type || {}).some(([, value]) => value);

  const handleFilterTypeChange = (filterType: ENotificationFilterType, filterValue: boolean) =>
    updateFilters("type", {
      ...filters.type,
      [filterType]: filterValue,
    });

  const handleClearFilters = () => {
    updateFilters("type", {
      [ENotificationFilterType.ASSIGNED]: false,
      [ENotificationFilterType.CREATED]: false,
      [ENotificationFilterType.SUBSCRIBED]: false,
    });
  };

  if (!isFiltersEnabled || !workspaceSlug) return <></>;
  return (
    <Header variant={EHeaderVariant.TERNARY}>
      <Header.LeftItem className="w-full">
        {FILTER_TYPE_OPTIONS.map((filter) => {
          const isSelected = filters?.type?.[filter?.value] || false;
          if (!isSelected) return <></>;
          return (
            <Pill
              key={filter.value}
              size="md"
              variant="outline"
              label={t(filter.i18n_label)}
              endIcon={<Icon icon={CloseOutline} />}
              onClick={() => handleFilterTypeChange(filter?.value, !isSelected)}
            />
          );
        })}
        <Pill
          size="md"
          variant="outline"
          label={t("common.clear_all")}
          endIcon={<Icon icon={CloseOutline} />}
          onClick={handleClearFilters}
        />
      </Header.LeftItem>
    </Header>
  );
});
