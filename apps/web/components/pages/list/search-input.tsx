// plandy imports
import { ExpandableSearch } from "@makeplandy/propel/components/expandable-search";
import { useTranslation } from "@plandy/i18n";

type Props = {
  searchQuery: string;
  updateSearchQuery: (val: string) => void;
};

export function PageSearchInput(props: Props) {
  const { searchQuery, updateSearchQuery } = props;
  // plandy hooks
  const { t } = useTranslation();

  return (
    <ExpandableSearch
      aria-label={t("search")}
      clearLabel={t("common.clear")}
      size="md"
      placeholder="Search pages"
      value={searchQuery}
      onValueChange={(value) => updateSearchQuery(value)}
    />
  );
}
