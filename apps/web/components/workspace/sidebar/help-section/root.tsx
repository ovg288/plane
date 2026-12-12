import React, { useState } from "react";
import { observer } from "mobx-react";
import { HelpOutline, PagesOutline, UserAltOutline } from "@makeplandy/propel/icons";
import { TALK_TO_SALES_URL } from "@plandy/constants";
import { useTranslation } from "@plandy/i18n";
// ui
import { Icon } from "@makeplandy/propel/components/icon";
import { Menu, MenuContent, MenuFooter, MenuItem, MenuSeparator, MenuTrigger } from "@makeplandy/propel/components/menu";
import { Tooltip } from "@makeplandy/propel/components/tooltip";
import { IconButton } from "@makeplandy/propel/elements/icon-button";
// components
import { ProductUpdatesModal } from "@/components/global";
import { PlandyVersionNumber } from "@/components/global/version-number";
// hooks
import { usePowerK } from "@/hooks/store/use-power-k";

export const HelpMenuRoot = observer(function HelpMenuRoot() {
  // store hooks
  const { t } = useTranslation();
  const { toggleShortcutsListModal } = usePowerK();
  // states
  const [isProductUpdatesModalOpen, setProductUpdatesModalOpen] = useState(false);

  return (
    <>
      <ProductUpdatesModal isOpen={isProductUpdatesModalOpen} handleClose={() => setProductUpdatesModalOpen(false)} />

      <Menu>
        <Tooltip label={t("power_k.group_titles.help")} side="bottom">
          <MenuTrigger
            render={
              <IconButton
                variant="ghost"
                size="md"
                aria-label={t("power_k.group_titles.help")}
                render={<button type="button" className="data-popup-open:bg-layer-transparent-active" />}
              >
                <HelpOutline className="size-4.5" />
              </IconButton>
            }
          />
        </Tooltip>
        <MenuContent
          side="bottom"
          align="end"
          footer={
            <MenuFooter>
              <PlandyVersionNumber />
            </MenuFooter>
          }
        >
          <MenuItem
            icon={<Icon icon={PagesOutline} tint="secondary" />}
            label={t("documentation")}
            onClick={() => window.open("https://go.plandy.so/p-docs", "_blank")}
          />
          <MenuItem
            icon={<Icon icon={UserAltOutline} tint="secondary" />}
            label={t("contact_sales")}
            onClick={() => window.open(TALK_TO_SALES_URL, "_blank", "noopener,noreferrer")}
          />
          <MenuSeparator />
          <MenuItem label={t("keyboard_shortcuts")} onClick={() => toggleShortcutsListModal(true)} />
          <MenuItem label={t("whats_new")} onClick={() => setProductUpdatesModalOpen(true)} />
          <MenuItem
            label="Forum"
            onClick={() => window.open("https://forum.plandy.so", "_blank", "noopener,noreferrer")}
          />
        </MenuContent>
      </Menu>
    </>
  );
});
