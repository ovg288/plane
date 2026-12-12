import { PriorityIcon } from "@plandy/blocks/icons";
import { useTranslation } from "@plandy/i18n";
import { CloseOutline } from "@makeplandy/propel/icons";
import { Icon } from "@makeplandy/propel/components/icon";
import { IconButton } from "@makeplandy/propel/components/icon-button";
import type { TIssuePriorities } from "@plandy/blocks/icons";

type Props = {
  handleRemove: (val: string) => void;
  values: TIssuePriorities[];
};

export function AppliedPriorityFilters(props: Props) {
  const { handleRemove, values } = props;
  const { t } = useTranslation();

  return (
    <>
      {values?.map((priority) => (
        <div key={priority} className="flex items-center gap-1 rounded-sm bg-layer-3 p-1 text-caption-sm-regular">
          <PriorityIcon priority={priority} className={`h-3 w-3`} />
          {priority}
          <IconButton
            variant="ghost"
            size="xs"
            aria-label={`${t("common.remove")} ${priority}`}
            showTooltip={false}
            icon={<Icon icon={CloseOutline} />}
            onClick={() => handleRemove(priority)}
          />
        </div>
      ))}
    </>
  );
}
