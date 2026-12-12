import { BoardOutline, ListOutline, TimelineOutline } from "@makeplandy/propel/icons";
import type { IBaseLayoutConfig } from "@plandy/types";

export const BASE_LAYOUTS: IBaseLayoutConfig[] = [
  {
    key: "list",
    icon: ListOutline,
    label: "List Layout",
  },
  {
    key: "kanban",
    icon: BoardOutline,
    label: "Board Layout",
  },
  {
    key: "gantt",
    icon: TimelineOutline,
    label: "Gantt Layout",
  },
];
