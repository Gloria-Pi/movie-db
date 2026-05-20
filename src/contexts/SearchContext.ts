import { createContext } from "react";

type SearchContextType = {
  searchParam: string;
  setSearchParam: React.Dispatch<React.SetStateAction<string>>;
};

export const SearchContext = createContext<SearchContextType | undefined>(
  undefined,
);
