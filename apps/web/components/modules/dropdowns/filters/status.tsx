import { observer } from "mobx-react";
// plandy imports
import { MODULE_STATUS } from "@plandy/constants";
import { useTranslation } from "@plandy/i18n";
import { ModuleStatusIcon } from "@plandy/blocks/icons";
import type { TModuleStatus } from "@plandy/types";
// components
import { FilterSubmenu } from "@/components/common/filters/filter-submenu";

type Props = {
  appliedFilters: TModuleStatus[] | null;
  handleUpdate: (val: string) => void;
};

export const FilterStatus = observer(function FilterStatus(props: Props) {
  const { appliedFilters, handleUpdate } = props;
  // plandy hooks
  const { t } = useTranslation();
  // derived values
  const options = MODULE_STATUS.map((status) => ({
    value: status.value,
    label: t(status.i18n_label),
    icon: <ModuleStatusIcon status={status.value} />,
  }));

  return <FilterSubmenu label="Status" options={options} appliedFilters={appliedFilters} onToggle={handleUpdate} />;
});
