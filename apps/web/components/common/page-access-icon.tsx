import { ArchiveOutline, GlobeOutline, LockOutline } from "@makeplandy/propel/icons";
import { EPageAccess } from "@plandy/constants";
import type { TPage } from "@plandy/types";

export function PageAccessIcon(page: TPage) {
  return (
    <div>
      {page.archived_at ? (
        <ArchiveOutline className="h-2.5 w-2.5 text-tertiary" />
      ) : page.access === EPageAccess.PUBLIC ? (
        <GlobeOutline className="h-2.5 w-2.5 text-tertiary" />
      ) : (
        <LockOutline className="h-2.5 w-2.5 text-tertiary" />
      )}
    </div>
  );
}
