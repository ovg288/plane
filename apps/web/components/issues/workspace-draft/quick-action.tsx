import { observer } from "mobx-react";
import { useTranslation } from "@plandy/i18n";
// ui
import { Icon } from "@makeplandy/propel/components/icon";
import { IconButton } from "@makeplandy/propel/components/icon-button";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@makeplandy/propel/components/menu";
import { MoreHorizontalOutline } from "@makeplandy/propel/icons";
import type { TContextMenuItem } from "@plandy/blocks/context-menu";
import { ContextMenu, getRenderableItems, resolveItemVariant } from "@plandy/blocks/context-menu";

export interface Props {
  parentRef: React.RefObject<HTMLElement | null>;
  MENU_ITEMS: TContextMenuItem[];
}

export const WorkspaceDraftIssueQuickActions = observer(function WorkspaceDraftIssueQuickActions(props: Props) {
  const { parentRef, MENU_ITEMS } = props;

  const { t } = useTranslation();

  return (
    <>
      <ContextMenu parentRef={parentRef} items={MENU_ITEMS} />
      <Menu>
        <MenuTrigger
          render={
            <IconButton
              variant="ghost"
              size="sm"
              aria-label={t("aria_labels.common.more_actions")}
              icon={<Icon icon={MoreHorizontalOutline} />}
            />
          }
        />
        <MenuContent side="bottom" align="end">
          {getRenderableItems(MENU_ITEMS).map((item) => (
            <MenuItem
              key={item.key}
              variant={resolveItemVariant(item)}
              icon={item.icon ? <Icon icon={item.icon} /> : undefined}
              label={t(item.title || "")}
              description={item.description}
              onClick={() => {
                item.action();
              }}
              disabled={item.disabled}
            />
          ))}
        </MenuContent>
      </Menu>
    </>
  );
});
