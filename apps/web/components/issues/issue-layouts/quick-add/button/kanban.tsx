import { observer } from "mobx-react";

import { useTranslation } from "@plandy/i18n";
import { AddOutline } from "@makeplandy/propel/icons";
import type { TQuickAddIssueButton } from "../root";

export const KanbanQuickAddIssueButton = observer(function KanbanQuickAddIssueButton(props: TQuickAddIssueButton) {
  const { onClick, isEpic = false } = props;
  const { t } = useTranslation();
  return (
    <div
      className="flex w-full cursor-pointer items-center gap-2 rounded-lg bg-layer-1 px-2 py-1 hover:bg-layer-transparent-hover"
      onClick={onClick}
    >
      <AddOutline className="h-3.5 w-3.5" />
      <span className="text-body-xs-medium">{isEpic ? t("epic.new") : t("issue.new")}</span>
    </div>
  );
});
