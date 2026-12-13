import { useQuery } from "@tanstack/react-query";
import { Search, X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import Select from "react-select";
import { getSearchResults } from "../services/getSearchResults";
import MediaSearchCard from "./MediaSearchCard";
import PersonSearchCard from "./PersonSearchCard";
import type { SearchOption } from "../types";
import { searchOptions } from "../../constants/searchOptions";
type Props = {
  setIsSearchOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const ModalSearch = ({ setIsSearchOpen }: Props) => {
  const searchRef = useRef<HTMLInputElement>(null);

  const [searchSelect, setSearchSelect] = useState<SearchOption>({
    value: "multi",
    label: "All",
  });
  const [query, setQuery] = useState<string | undefined>();
  const { data: searchResults } = useQuery({
    queryFn: () => getSearchResults(searchSelect.value, query!),
    queryKey: [searchSelect.value, query],
    enabled: !!query,
  });
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [setIsSearchOpen]);
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);
  return (
    <div
      className="fixed inset-0 z-30 bg-black/40"
      onClick={() => {
        setIsSearchOpen(false);
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-background fixed top-30 left-1/2 w-150 -translate-x-1/2 overflow-hidden rounded-xl"
      >
        <div className="flex h-20 w-full items-center gap-2 border-b border-b-gray-500 px-2">
          <Search className="w-10" />
          <Select<SearchOption>
            value={searchSelect}
            onChange={(option) => {
              if (option) setSearchSelect(option);
            }}
            options={searchOptions}
            styles={{
              menu: (baseStyles) => ({
                ...baseStyles,
                minWidth: 150,
                border: "#6f0000",
                backgroundColor: "#fff3e1",
                zIndex: 20,
                padding: 2,
                borderRadius: 8,
                fontSize: 14,
              }),
              option: (baseStyles, { isSelected, isFocused }) => ({
                ...baseStyles,
                borderRadius: 8,
                backgroundColor: isSelected
                  ? "#6f0000"
                  : isFocused
                    ? "#6f00009c"
                    : "#fff3e1",
                color: isFocused ? "white" : isSelected ? "white" : "black",
                transition: "all 200ms ease",
              }),
              control: (baseStyles) => ({
                ...baseStyles,
                border: 0,
                backgroundColor: "white",
                fontSize: 14,
                fontWeight: 500,
                boxShadow: "none",
                borderRadius: 8,
              }),
            }}
          />
          <input
            onChange={(e) => {
              setQuery(e.target.value);
            }}
            type="text"
            className="h-9.5 flex-1 border-0 px-2 outline-0"
            placeholder="Search movies and TV shows..."
            ref={searchRef}
          />
          {query && (
            <button
              onClick={() => {
                setQuery(undefined);
                searchRef.current?.value === "";
              }}
              className="mr-3 hover:cursor-pointer"
            >
              <X className="transition-all duration-200 hover:stroke-gray-500" />
            </button>
          )}
        </div>
        {!query && (
          <div className="flex h-70 items-center justify-center">
            <div className="max-w-70 -translate-y-1/3">
              <div className="flex items-center justify-center">
                <Search className="size-10 stroke-gray-600" />
              </div>
              <p className="py-3 text-center font-semibold">
                Find something to watch
              </p>
              <p className="text-center text-sm">
                Start typing a title, then narrow by{" "}
                <span className="font-semibold">Movies</span>,{" "}
                <span className="font-semibold">TV Shows</span> or{" "}
                <span className="font-semibold">People</span>.
              </p>
            </div>
          </div>
        )}
        {query && searchResults?.results.length !== 0 && (
          <div className="max-h-[60vh] overflow-y-auto py-4">
            <div className="px-2">
              {searchResults?.results?.map((result) =>
                "kind" in result ? (
                  <PersonSearchCard
                    key={result.id}
                    result={result}
                    handleClick={() => setIsSearchOpen(false)}
                  />
                ) : (
                  <MediaSearchCard
                    key={result.id}
                    result={result}
                    handleClick={() => setIsSearchOpen(false)}
                  />
                ),
              )}
            </div>
          </div>
        )}
        {query && searchResults?.results.length === 0 && (
          <p className="py-6 text-center text-sm">No results for {query}</p>
        )}
      </div>
    </div>
  );
};

export default ModalSearch;
