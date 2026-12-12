import { observer } from "mobx-react";
// plandy imports
import { Badge } from "@makeplandy/propel/components/badge";
import { Icon } from "@makeplandy/propel/components/icon";
import { Tooltip } from "@makeplandy/propel/components/tooltip";
import { WebDisabledOutline } from "@makeplandy/propel/icons";
// hooks
import useOnlineStatus from "@/hooks/use-online-status";
// store
import type { TPageInstance } from "@/store/pages/base-page";

type Props = {
  page: TPageInstance;
};

export const PageOfflineBadge = observer(function PageOfflineBadge({ page }: Props) {
  // use online status
  const { isOnline } = useOnlineStatus();

  if (!page.isContentEditable || isOnline) return null;

  return (
    <Tooltip
      label="You are offline. You can continue making changes. They will be synced when you are back online."
      layout="stacked"
    >
      <Badge variant="neutral" size="sm" startIcon={<Icon icon={WebDisabledOutline} />} label="Offline" />
    </Tooltip>
  );
});
