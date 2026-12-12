import { observer } from "mobx-react";
import { HomeOutline, WidgetOutline } from "@makeplandy/propel/icons";
// plandy imports
import { useTranslation } from "@plandy/i18n";
import { Button } from "@makeplandy/propel/components/button";
import { Icon } from "@makeplandy/propel/components/icon";
import { IconButton } from "@makeplandy/propel/components/icon-button";
import { Breadcrumbs } from "@plandy/blocks/breadcrumb";
import { Header } from "@plandy/blocks/layout";
// components
import { BreadcrumbLink } from "@/components/common/breadcrumb-link";
// hooks
import { useHome } from "@/hooks/store/use-home";

export const WorkspaceDashboardHeader = observer(function WorkspaceDashboardHeader() {
  // plandy hooks
  const { t } = useTranslation();
  // hooks
  const { toggleWidgetSettings } = useHome();

  return (
    <>
      <Header>
        <Header.LeftItem>
          <div className="flex items-center gap-2">
            <Breadcrumbs>
              <Breadcrumbs.Item
                component={
                  <BreadcrumbLink label={t("home.title")} icon={<HomeOutline className="h-4 w-4 text-tertiary" />} />
                }
              />
            </Breadcrumbs>
          </div>
        </Header.LeftItem>
        <Header.RightItem>
          <div className="my-auto mb-0 md:hidden">
            <IconButton
              variant="secondary"
              size="md"
              onClick={() => toggleWidgetSettings(true)}
              icon={<Icon icon={WidgetOutline} />}
              aria-label={t("home.manage_widgets")}
            />
          </div>
          <div className="my-auto mb-0 hidden md:block">
            <Button
              variant="secondary"
              size="md"
              stretch="auto"
              onClick={() => toggleWidgetSettings(true)}
              icon={<Icon icon={WidgetOutline} />}
              label={t("home.manage_widgets")}
            />
          </div>
        </Header.RightItem>
      </Header>
    </>
  );
});
