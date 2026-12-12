import { DeactivatedOutline, MinusOutline, TickCircleOutline } from "@makeplandy/propel/icons";
import type { EProductSubscriptionEnum } from "@plandy/types";
// plandy imports
// constants
import type { TPlanFeatureData } from "@/components/workspace/billing/comparison/plans";

type TPlanFeatureDetailProps = {
  subscriptionType: EProductSubscriptionEnum;
  data: TPlanFeatureData;
};

export function PlanFeatureDetail(props: TPlanFeatureDetailProps) {
  const { data } = props;

  if (data === null || data === undefined) {
    return <MinusOutline className="size-4 text-placeholder" />;
  }
  if (data === true) {
    return <TickCircleOutline className="size-4 text-accent-primary" />;
  }
  if (data === false) {
    return <DeactivatedOutline className="size-4 text-placeholder" />;
  }
  return <>{data}</>;
}
