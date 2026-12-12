// plandy imports
import { Button } from "@makeplandy/propel/components/button";
import { Icon } from "@makeplandy/propel/components/icon";
import { IconButton } from "@makeplandy/propel/components/icon-button";
import { Github } from "@makeplandy/propel/icons";
import { useTranslation } from "@plandy/i18n";

const GITHUB_REPO_URL = "https://github.com/makeplandy/plandy";

export function StarUsOnGitHubLink() {
  // plandy hooks
  const { t } = useTranslation();
  const label = t("home.star_us_on_github");

  return (
    <>
      {/* labelled tertiary button from md up; icon-only below, as the label used to hide there */}
      <span className="hidden shrink-0 md:flex">
        <Button
          variant="tertiary"
          size="md"
          stretch="auto"
          nativeButton={false}
          render={<a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer" aria-label={label} />}
          icon={<Icon icon={Github} />}
          label={label}
        />
      </span>
      <span className="flex shrink-0 md:hidden">
        <IconButton
          variant="tertiary"
          size="md"
          nativeButton={false}
          render={<a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer" aria-label={label} />}
          icon={<Icon icon={Github} />}
          aria-label={label}
          showTooltip={false}
        />
      </span>
    </>
  );
}
