import { observer } from "mobx-react";

// icons
import { EIconSize } from "@plandy/constants";
import { StateGroupIcon } from "@plandy/blocks/icons";
import type { TStateGroups } from "@plandy/types";
import { RemovableChip } from "@/components/common/removable-chip";

type Props = {
  handleRemove: (val: string) => void;
  values: string[];
};

export const AppliedStateGroupFilters = observer(function AppliedStateGroupFilters(props: Props) {
  const { handleRemove, values } = props;

  return (
    <>
      {values.map((stateGroup) => (
        <RemovableChip
          key={stateGroup}
          variant="soft"
          icon={<StateGroupIcon stateGroup={stateGroup as TStateGroups} size={EIconSize.SM} />}
          label={stateGroup}
          ariaLabel={stateGroup}
          onRemove={() => handleRemove(stateGroup)}
        />
      ))}
    </>
  );
});
