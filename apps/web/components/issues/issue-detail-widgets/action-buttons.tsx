import React from "react";
import { TooltipProvider } from "@makeplandy/propel/components/tooltip";
import { AttachOutline, LinkOutline, RelationsOutline, SubWorkItemsOutline } from "@makeplandy/propel/icons";
// plandy imports
import {
  EntityDetailWidgetToolbar,
  EntityDetailWidgetToolbarGroup,
  EntityDetailWidgetToolbarIconButton,
  EntityDetailWidgetToolbarMenuButton,
  EntityDetailWidgetToolbarTextButton,
} from "@plandy/blocks/entity-detail";
import { useTranslation } from "@plandy/i18n";
import type { TIssueServiceType, TWorkItemWidgets } from "@plandy/types";
// local imports
import { IssueAttachmentActionButton } from "./attachments";
import { IssueLinksActionButton } from "./links";
import { RelationActionButton } from "./relations";
import { SubIssuesActionButton } from "./sub-issues";

type Props = {
  workspaceSlug: string;
  projectId: string;
  issueId: string;
  disabled: boolean;
  issueServiceType: TIssueServiceType;
  hideWidgets?: TWorkItemWidgets[];
};

export function IssueDetailWidgetActionButtons(props: Props) {
  const { workspaceSlug, projectId, issueId, disabled, issueServiceType, hideWidgets } = props;
  // translation
  const { t } = useTranslation();
  // derived values
  const showLinks = !hideWidgets?.includes("links");
  const showAttachments = !hideWidgets?.includes("attachments");

  return (
    <TooltipProvider>
      <EntityDetailWidgetToolbar aria-label={t("entity_detail_toolbar")}>
        {!hideWidgets?.includes("sub-work-items") && (
          <EntityDetailWidgetToolbarGroup>
            <SubIssuesActionButton
              issueId={issueId}
              customButton={
                <EntityDetailWidgetToolbarTextButton
                  icon={<SubWorkItemsOutline className="size-3.5 shrink-0" />}
                  label={t("issue.add.sub_issue")}
                  disabled={disabled}
                />
              }
              disabled={disabled}
              issueServiceType={issueServiceType}
            />
          </EntityDetailWidgetToolbarGroup>
        )}
        {!hideWidgets?.includes("relations") && (
          <EntityDetailWidgetToolbarGroup>
            <RelationActionButton
              issueId={issueId}
              customButton={
                <EntityDetailWidgetToolbarMenuButton
                  icon={<RelationsOutline className="size-3.5 shrink-0" />}
                  aria-label={t("issue.add.relation")}
                  disabled={disabled}
                />
              }
              disabled={disabled}
              issueServiceType={issueServiceType}
            />
          </EntityDetailWidgetToolbarGroup>
        )}
        {(showLinks || showAttachments) && (
          <EntityDetailWidgetToolbarGroup>
            {showLinks && (
              <IssueLinksActionButton
                tooltip={t("issue.add.link")}
                customButton={
                  <EntityDetailWidgetToolbarIconButton
                    icon={<LinkOutline className="size-3.5 shrink-0" />}
                    aria-label={t("issue.add.link")}
                  />
                }
                disabled={disabled}
                issueServiceType={issueServiceType}
              />
            )}
            {showAttachments && (
              <IssueAttachmentActionButton
                workspaceSlug={workspaceSlug}
                projectId={projectId}
                issueId={issueId}
                tooltip={t("common.attach")}
                customButton={
                  <EntityDetailWidgetToolbarIconButton
                    icon={<AttachOutline className="size-3.5 shrink-0" />}
                    aria-label={t("common.attach")}
                  />
                }
                disabled={disabled}
                issueServiceType={issueServiceType}
              />
            )}
          </EntityDetailWidgetToolbarGroup>
        )}
      </EntityDetailWidgetToolbar>
    </TooltipProvider>
  );
}
