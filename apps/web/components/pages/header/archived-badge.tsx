import { observer } from "mobx-react";
// plandy imports
import { Badge } from "@makeplandy/propel/components/badge";
import { Icon } from "@makeplandy/propel/components/icon";
import { ArchiveOutline } from "@makeplandy/propel/icons";
import { renderFormattedDate } from "@plandy/utils";
// store
import type { TPageInstance } from "@/store/pages/base-page";

type Props = {
  page: TPageInstance;
};

export const PageArchivedBadge = observer(function PageArchivedBadge({ page }: Props) {
  if (!page.archived_at) return null;

  return (
    <Badge
      variant="brand"
      size="sm"
      startIcon={<Icon icon={ArchiveOutline} />}
      label={`Archived at ${renderFormattedDate(page.archived_at) ?? ""}`}
    />
  );
});
