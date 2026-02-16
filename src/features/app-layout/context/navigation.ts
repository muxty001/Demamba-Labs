import { createContext, useContext } from "react";

export interface NavigationContextType {
  currentPage: string;
  navigate: (page: string) => void;
}

export const NavigationContext = createContext<NavigationContextType>({
  currentPage: "home",
  navigate: () => {},
});

export const useNavigation = () => useContext(NavigationContext);
