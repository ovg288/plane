import { observer } from "mobx-react";
// plandy imports
import { NETWORK_CHOICES } from "@plandy/constants";
import { useTranslation } from "@plandy/i18n";
// components
import { FilterSubmenu } from "@/components/common/filters/filter-submenu";
// local imports
import { ProjectNetworkIcon } from "../../project-network-icon";

type Props = {
  appliedFilters: string[] | null;
  handleUpdate: (val: string) => void;
};

export const FilterAccess = observer(function FilterAccess(props: Props) {
  const { appliedFilters, handleUpdate } = props;
  // plandy hooks
  const { t } = useTranslation();
  // derived values
  const options = NETWORK_CHOICES.map((access) => ({
    value: `${access.key}`,
    label: t(access.i18n_label),
    icon: <ProjectNetworkIcon iconKey={access.iconKey} />,
  }));

  return <FilterSubmenu label="Access" options={options} appliedFilters={appliedFilters} onToggle={handleUpdate} />;
});
