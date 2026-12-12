// plandy imports
import { AnchorButton } from "@makeplandy/propel/components/anchor-button";
import { useTranslation } from "@plandy/i18n";

type Props = {
  href: string;
};

/** A compact "Docs" link that opens the matching help-center page in a new tab. */
export function SettingsDocsLink({ href }: Props) {
  const { t } = useTranslation();

  return (
    <span className="ms-1 inline-flex align-middle">
      <AnchorButton variant="secondary" size="xs" href={href} external label={t("docs")} />
    </span>
  );
}
