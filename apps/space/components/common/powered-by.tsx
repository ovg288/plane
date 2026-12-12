import { WEBSITE_URL } from "@plandy/constants";
// assets
import { PlandyLogo } from "@plandy/blocks/icons";

type TPoweredBy = {
  disabled?: boolean;
};

export function PoweredBy(props: TPoweredBy) {
  // props
  const { disabled = false } = props;

  if (disabled || !WEBSITE_URL) return null;

  return (
    <a
      href={WEBSITE_URL}
      className="fixed right-5 bottom-2.5 !z-[999999] flex items-center gap-1 rounded-sm border border-subtle bg-layer-3 px-2 py-1 shadow-raised-100"
      target="_blank"
      rel="noreferrer noopener"
    >
      <PlandyLogo className="h-3 w-auto text-primary" />
      <div className="text-caption-sm-regular">
        Powered by <span className="font-semibold">Plandy Publish</span>
      </div>
    </a>
  );
}
