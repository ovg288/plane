// plandy imports
import { PlandyToastProvider } from "@plandy/blocks/toast";

/**
 * The toast viewport comes from `@plandy/blocks/toast`, which mounts Propel's `ToastProvider` and
 * binds it to the shared toast manager. It reads the theme off the CSS variables, so there is no
 * `theme` prop. It calls `useTranslation`, so this must stay inside `TranslationProvider` (see
 * `app/providers.tsx`).
 */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  return <PlandyToastProvider>{children}</PlandyToastProvider>;
}
