// plandy imports
import { Button } from "@makeplandy/propel/components/button";
import {
  DialogActions,
  DialogBody,
  DialogDescription,
  DialogHeader,
  DialogHeading,
  DialogMain,
  DialogTitle,
} from "@makeplandy/propel/components/dialog";
import { useTranslation } from "@plandy/i18n";
import type { IWebhook } from "@plandy/types";
// local imports
import { WebhookSecretKey } from "./form";

type Props = {
  handleClose: () => void;
  webhookDetails: IWebhook;
};

export function GeneratedHookDetails(props: Props) {
  const { handleClose, webhookDetails } = props;
  const { t } = useTranslation();

  return (
    <>
      <DialogMain>
        <DialogHeader>
          <DialogHeading>
            <DialogTitle>{t("workspace_settings.key_created")}</DialogTitle>
            <DialogDescription>{t("workspace_settings.copy_key")}</DialogDescription>
          </DialogHeading>
        </DialogHeader>
        <DialogBody>
          <WebhookSecretKey data={webhookDetails} />
        </DialogBody>
      </DialogMain>
      <DialogActions>
        <Button variant="secondary" size="md" stretch="auto" label={t("close")} onClick={handleClose} />
      </DialogActions>
    </>
  );
}
