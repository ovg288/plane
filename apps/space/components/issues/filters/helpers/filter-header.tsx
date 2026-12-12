import React from "react";
import { Icon } from "@makeplandy/propel/components/icon";
import { IconButton } from "@makeplandy/propel/components/icon-button";
// icons
import { ChevronDownOutline, ChevronUpOutline } from "@makeplandy/propel/icons";

interface IFilterHeader {
  title: string;
  isPreviewEnabled: boolean;
  handleIsPreviewEnabled: () => void;
}

export function FilterHeader({ title, isPreviewEnabled, handleIsPreviewEnabled }: IFilterHeader) {
  return (
    <div className="sticky top-0 flex items-center justify-between gap-2 bg-layer-2">
      <div className="grow truncate text-caption-sm-medium text-placeholder">{title}</div>
      <IconButton
        variant="ghost"
        size="xs"
        aria-label={title}
        aria-expanded={isPreviewEnabled}
        showTooltip={false}
        onClick={handleIsPreviewEnabled}
        icon={<Icon icon={isPreviewEnabled ? ChevronUpOutline : ChevronDownOutline} />}
      />
    </div>
  );
}
