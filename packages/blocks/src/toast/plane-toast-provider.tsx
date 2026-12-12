import { Icon as PropelIcon } from "@makeplandy/propel/components/icon";
import { IconButton } from "@makeplandy/propel/components/icon-button";
import { ToastProvider } from "@makeplandy/propel/components/toast";
import { CloseOutline } from "@makeplandy/propel/icons";
import type { ReactNode } from "react";
import { useTranslation } from "@plandy/i18n";
import { toastManager } from "./toast-manager";

export type PlandyToastProviderProps = {
  children?: ReactNode;
};

/**
 * Mounts the toast viewport once, near the app root, and binds it to the shared {@link toastManager}
 * so the imperative `setToast` / `setPromiseToast` helpers reach it from anywhere. `ToastProvider`
 * renders the portal, viewport and toast list itself — nothing else needs mounting here.
 */
export function PlandyToastProvider({ children }: PlandyToastProviderProps) {
  // plandy hooks
  const { t } = useTranslation();

  return (
    <ToastProvider
      toastManager={toastManager}
      close={<IconButton variant="ghost" size="xs" aria-label={t("close")} icon={<PropelIcon icon={CloseOutline} />} />}
    >
      {children}
    </ToastProvider>
  );
}
PlandyToastProvider.displayName = "blocks.PlandyToastProvider";
