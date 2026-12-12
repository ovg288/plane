import React from "react";
// plandy package imports
import { useTranslation } from "@plandy/i18n";
import { cn } from "@plandy/utils";

type Props = {
  i18nTitle: string;
  children: React.ReactNode;
  className?: string;
};

function AnalyticsWrapper(props: Props) {
  const { i18nTitle, children, className } = props;
  const { t } = useTranslation();
  return (
    <div className={cn("px-page-x pt-8 pb-4", className)}>
      <h1 className={"mb-4 text-h4-bold md:mb-6"}>{t(i18nTitle)}</h1>
      {children}
    </div>
  );
}

export default AnalyticsWrapper;
