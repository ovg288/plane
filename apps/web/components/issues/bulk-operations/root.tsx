import { observer } from "mobx-react";
// ui
import { Banner } from "@makeplandy/propel/components/banner";
import { Button } from "@makeplandy/propel/components/button";
import { MARKETING_PLANDY_ONE_PAGE_LINK } from "@plandy/constants";
import { useTranslation } from "@plandy/i18n";
import { cn } from "@plandy/utils";
// hooks
import { useMultipleSelectStore } from "@/hooks/store/use-multiple-select-store";
import type { TSelectionHelper } from "@/hooks/use-multiple-select";

type Props = {
  className?: string;
  selectionHelpers: TSelectionHelper;
};

export const IssueBulkOperationsRoot = observer(function IssueBulkOperationsRoot(props: Props) {
  const { className, selectionHelpers } = props;
  // translation
  const { t } = useTranslation();
  // store hooks
  const { isSelectionActive } = useMultipleSelectStore();

  if (!isSelectionActive || selectionHelpers.isSelectionDisabled) return null;

  return (
    <div className={cn("sticky bottom-0 left-0 z-[2] grid h-20 place-items-center px-3.5", className)}>
      <Banner
        placement="inline"
        variant="accent"
        icon={null}
        title={t("bulk_operations.upgrade_banner.message")}
        actions={
          <Button
            variant="primary"
            size="sm"
            stretch="auto"
            label={t("bulk_operations.upgrade_banner.cta")}
            nativeButton={false}
            render={
              <a
                href={MARKETING_PLANDY_ONE_PAGE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("bulk_operations.upgrade_banner.cta")}
              />
            }
          />
        }
        render={<div className="w-full" />}
      />
    </div>
  );
});
