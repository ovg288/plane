import { observer } from "mobx-react";
import { Icon } from "@makeplandy/propel/components/icon";
import { IconButton } from "@makeplandy/propel/components/icon-button";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@makeplandy/propel/components/menu";
import { MoreHorizontalOutline } from "@makeplandy/propel/icons";
import type { TContextMenuItem } from "@plandy/blocks/context-menu";
import { getRenderableItems, resolveItemVariant } from "@plandy/blocks/context-menu";
import { setToast } from "@plandy/blocks/toast";
import { useTranslation } from "@plandy/i18n";
import { copyUrlToClipboard } from "@plandy/utils";
import { useLayoutMenuItems } from "@/components/common/quick-actions-helper";

type Props = {
  workspaceSlug: string;
  projectId: string;
  storeType: "PROJECT" | "EPIC";
};

export const LayoutQuickActions = observer(function LayoutQuickActions(props: Props) {
  const { workspaceSlug, projectId, storeType } = props;
  // plandy hooks
  const { t } = useTranslation();

  const layoutLink = `${workspaceSlug}/projects/${projectId}/${storeType === "EPIC" ? "epics" : "issues"}`;

  const handleCopyLink = async () => {
    await copyUrlToClipboard(layoutLink);
    setToast({
      type: "success",
      title: "Link copied",
      message: `${storeType === "EPIC" ? "Epics" : "Work items"} link copied to clipboard.`,
    });
  };

  const handleOpenInNewTab = () => window.open(`/${layoutLink}`, "_blank");

  const menuResult = useLayoutMenuItems({
    workspaceSlug,
    projectId,
    storeType,
    handleCopyLink,
    handleOpenInNewTab,
  });

  const MENU_ITEMS: TContextMenuItem[] = Array.isArray(menuResult) ? menuResult : menuResult.items;
  const additionalModals = Array.isArray(menuResult) ? null : menuResult.modals;

  return (
    <>
      {additionalModals}
      <Menu>
        <MenuTrigger
          render={
            <IconButton
              size="md"
              variant="tertiary"
              icon={<Icon icon={MoreHorizontalOutline} />}
              aria-label={t("common.options")}
            />
          }
        />
        <MenuContent side="bottom" align="end">
          {getRenderableItems(MENU_ITEMS).map((item) => (
            <MenuItem
              key={item.key}
              variant={resolveItemVariant(item)}
              icon={item.icon ? <Icon icon={item.icon} /> : undefined}
              label={item.title ?? ""}
              onClick={item.action}
              disabled={item.disabled}
            />
          ))}
        </MenuContent>
      </Menu>
    </>
  );
});
