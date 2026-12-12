import type { IconGlyph } from "@makeplandy/propel/components/icon";
import {
  BillingsOutline,
  BuildingOutline,
  ExportOutline,
  MembersOutline,
  WebhooksOutline,
} from "@makeplandy/propel/icons";
// plandy imports
import type { ISvgIcons } from "@plandy/blocks/icons";
import type { TWorkspaceSettingsTabs } from "@plandy/types";

export const WORKSPACE_SETTINGS_ICONS: Record<TWorkspaceSettingsTabs, IconGlyph | React.FC<ISvgIcons>> = {
  general: BuildingOutline,
  members: MembersOutline,
  export: ExportOutline,
  "billing-and-plans": BillingsOutline,
  webhooks: WebhooksOutline,
};
