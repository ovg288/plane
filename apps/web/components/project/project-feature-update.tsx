import { observer } from "mobx-react";
import Link from "next/link";
import { useTranslation } from "@plandy/i18n";
// ui
import { Button } from "@makeplandy/propel/components/button";
import { DialogActions, DialogBody, DialogInfo, DialogMain } from "@makeplandy/propel/components/dialog";
import { Logo } from "@plandy/blocks/emoji-icon-picker";
// components
// hooks
import { useProject } from "@/hooks/store/use-project";
// plandy web imports
import { ProjectFeaturesList } from "@/components/project/settings/features-list";

type Props = {
  workspaceSlug: string;
  projectId: string | null;
  onClose: () => void;
};

export const ProjectFeatureUpdate = observer(function ProjectFeatureUpdate(props: Props) {
  const { workspaceSlug, projectId, onClose } = props;
  // store hooks
  const { t } = useTranslation();
  const { getProjectById } = useProject();

  if (!workspaceSlug || !projectId) return null;
  const currentProjectDetails = getProjectById(projectId);
  if (!currentProjectDetails) return null;

  return (
    <>
      <DialogMain>
        <DialogBody tabIndex={0}>
          <ProjectFeaturesList workspaceSlug={workspaceSlug} projectId={projectId} isAdmin />
        </DialogBody>
      </DialogMain>
      <DialogActions>
        <DialogInfo>
          <div className="flex gap-1 text-body-xs-medium text-tertiary">
            {t("congrats")}
            <Logo logo={currentProjectDetails.logo_props} /> <p className="break-all">{currentProjectDetails.name}</p>{" "}
            {t("created").toLowerCase()}.
          </div>
        </DialogInfo>
        <Button variant="secondary" size="md" stretch="auto" onClick={onClose} label={t("close")} />
        <Button
          variant="primary"
          size="md"
          stretch="auto"
          nativeButton={false}
          render={<Link href={`/${workspaceSlug}/projects/${projectId}/issues`} onClick={onClose} />}
          label={t("open_project")}
        />
      </DialogActions>
    </>
  );
});
