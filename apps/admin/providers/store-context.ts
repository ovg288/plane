import { createContext } from "react";
// plandy admin store
import { RootStore } from "../store/root.store";

export const rootStore = new RootStore();

export const StoreContext = createContext<RootStore | undefined>(undefined);
