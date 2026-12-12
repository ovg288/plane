import { useFormContext } from "react-hook-form";
// plandy imports
import { ETabIndices } from "@plandy/constants";
import { useTranslation } from "@plandy/i18n";
import { Button } from "@makeplandy/propel/components/button";
import { DialogActions } from "@makeplandy/propel/components/dialog";
import type { IProject } from "@plandy/types";
// ui
// helpers
import { getTabIndex } from "@plandy/utils";

type Props = {
  handleClose: () => void;
  isMobile?: boolean;
  /** Id of the form to submit when the action row is rendered outside it. */
  formId?: string;
};

function ProjectCreateButtons(props: Props) {
  const { t } = useTranslation();
  const { handleClose, isMobile = false, formId } = props;
  const {
    formState: { isSubmitting },
  } = useFormContext<IProject>();

  const { getIndex } = getTabIndex(ETabIndices.PROJECT_CREATE, isMobile);

  return (
    <DialogActions>
      <Button
        variant="secondary"
        size="md"
        stretch="auto"
        label={t("common.cancel")}
        onClick={handleClose}
        tabIndex={getIndex("cancel")}
      />
      <Button
        variant="primary"
        size="md"
        stretch="auto"
        type="submit"
        form={formId}
        label={isSubmitting ? t("creating") : t("create_project")}
        loading={isSubmitting}
        tabIndex={getIndex("submit")}
      />
    </DialogActions>
  );
}

export default ProjectCreateButtons;
