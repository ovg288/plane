import type { TNetworkChoiceIconKey } from "@plandy/constants";
// plandy imports
import { GlobeOutline, LockOutline } from "@makeplandy/propel/icons";
import { cn } from "@plandy/utils";

type Props = {
  iconKey: TNetworkChoiceIconKey;
  className?: string;
};

export function ProjectNetworkIcon(props: Props) {
  const { iconKey, className } = props;
  // Get the icon key
  const getProjectNetworkIcon = () => {
    switch (iconKey) {
      case "Lock":
        return LockOutline;
      case "Globe2":
        return GlobeOutline;
      default:
        return null;
    }
  };

  // Get the icon
  const Icon = getProjectNetworkIcon();
  if (!Icon) return null;

  return <Icon className={cn("h-3 w-3", className)} />;
}
