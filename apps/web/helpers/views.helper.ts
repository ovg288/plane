import type { IconGlyph } from "@makeplandy/propel/components/icon";
import { VIEW_ACCESS_SPECIFIERS as VIEW_ACCESS_SPECIFIERS_CONSTANTS } from "@plandy/constants";
import { GlobeOutline, LockOutline } from "@makeplandy/propel/icons";

import type { ISvgIcons } from "@plandy/blocks/icons";
import { EViewAccess } from "@plandy/types";

const VIEW_ACCESS_ICONS = {
  [EViewAccess.PUBLIC]: GlobeOutline,
  [EViewAccess.PRIVATE]: LockOutline,
};

export const VIEW_ACCESS_SPECIFIERS: {
  key: EViewAccess;
  i18n_label: string;
  icon: IconGlyph | React.FC<ISvgIcons>;
}[] = VIEW_ACCESS_SPECIFIERS_CONSTANTS.map((option) => ({
  ...option,
  icon: VIEW_ACCESS_ICONS[option.key as keyof typeof VIEW_ACCESS_ICONS],
}));
