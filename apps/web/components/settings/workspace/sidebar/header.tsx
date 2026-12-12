import { ArrowNarrowLeftOutline } from "@makeplandy/propel/icons";
import { observer } from "mobx-react";
// plandy imports
import { ROLE_DETAILS } from "@plandy/constants";
import { useTranslation } from "@plandy/i18n";
import { IconButton } from "@makeplandy/propel/components/icon-button";
import { Icon } from "@makeplandy/propel/components/icon";
import { WorkspaceAvatar } from "@makeplandy/propel/components/workspace-avatar";
import { getFileURL } from "@plandy/utils";
// hooks
import { useUserPermissions } from "@/hooks/store/user";
import { useAppRouter } from "@/hooks/use-app-router";
import { useWorkspace } from "@/hooks/store/use-workspace";

export const WorkspaceSettingsSidebarHeader = observer(function WorkspaceSettingsSidebarHeader() {
  // router
  const router = useAppRouter();
  // store hooks
  const { getWorkspaceRoleByWorkspaceSlug } = useUserPermissions();
  const { currentWorkspace } = useWorkspace();
  // derived values
  const currentWorkspaceRole = currentWorkspace?.slug
    ? getWorkspaceRoleByWorkspaceSlug(currentWorkspace.slug)
    : undefined;
  // translation
  const { t } = useTranslation();

  if (!currentWorkspaceRole) return null;

  return (
    <div className="sticky top-0 z-[1] shrink-0 bg-surface-1 pb-1.5">
      <div className="flex items-center gap-2 py-3 pr-5 pl-4 text-body-md-medium">
        <IconButton
          variant="tertiary"
          size="sm"
          icon={<Icon icon={ArrowNarrowLeftOutline} size="sm" />}
          aria-label={t("back_to_workspace")}
          onClick={() => router.push(`/${currentWorkspace?.slug}/`)}
        />
        <p className="truncate">Workspace settings</p>
      </div>
      <div className="mt-1.5 flex items-center justify-between gap-2 px-5 py-0.5">
        <div className="flex min-w-0 items-center gap-2 truncate">
          <WorkspaceAvatar size="lg" src={getFileURL(currentWorkspace?.logo_url ?? "")} alt={currentWorkspace?.name} />
          <div className="min-w-0 truncate">
            <p className="truncate text-body-sm-medium">{currentWorkspace?.name}</p>
            <p className="truncate text-caption-md-regular">{t(ROLE_DETAILS[currentWorkspaceRole].i18n_title)}</p>
          </div>
        </div>
      </div>
    </div>
  );
});
