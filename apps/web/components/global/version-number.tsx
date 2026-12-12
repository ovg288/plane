// assets
import { useTranslation } from "@plandy/i18n";
import packageJson from "package.json";

export function PlandyVersionNumber() {
  const { t } = useTranslation();
  return (
    <span>
      {t("version")}: v{packageJson.version}
    </span>
  );
}
