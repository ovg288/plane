import React from "react";
import { observer } from "mobx-react";
import { RefreshOutline } from "@makeplandy/propel/icons";
// types
import type { TNameDescriptionLoader } from "@plandy/types";

type Props = {
  isSubmitting: TNameDescriptionLoader;
};

export const NameDescriptionUpdateStatus = observer(function NameDescriptionUpdateStatus(props: Props) {
  const { isSubmitting } = props;

  return (
    <>
      <div
        className={`flex items-center gap-x-2 transition-all duration-300 ${
          isSubmitting === "saved" ? "fade-out" : "fade-in"
        }`}
      >
        {isSubmitting !== "submitted" && isSubmitting !== "saved" && (
          <RefreshOutline className="size-3.5 animate-spin text-tertiary" />
        )}
        <span className="text-body-xs-regular text-tertiary">
          {isSubmitting === "submitting" ? "Saving..." : "Saved"}
        </span>
      </div>
    </>
  );
});
