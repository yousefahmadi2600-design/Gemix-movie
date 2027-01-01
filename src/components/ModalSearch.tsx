import { Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import MediaSearchCard from "./MediaSearchCard";
import PersonSearchCard from "./PersonSearchCard";
import type { SearchOption } from "../types";
import { searchOptions } from "../constants/searchOptions";
import useHandleEscape from "../hooks/useHandleEscape";
import BaseSelect from "./ui/BaseSelect";
import useDebounce from "../hooks/useDebounce";
import SearchCardSkeleton from "./skeleton/SearchCardSkeleton";
type Props = {
  handleClose: () => void;
};

const ModalSearch = ({ handleClose }: Props) => {
  const searchRef = useRef<HTMLInputElement>(null);

  const [selectedType, setSelectedType] = useState<SearchOption>({
    value: "multi",
    label: "All",
  });
  const { query, searchResultsQ, setQuery } = useDebounce(selectedType);
  useHandleEscape(handleClose);
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);
  return (
    <div className="fixed inset-0 z-30 bg-black/40" onClick={handleClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-background fixed top-30 left-1/2 w-150 -translate-x-1/2 overflow-hidden rounded-xl"
      >
        <div className="flex h-20 w-full items-center gap-2 border-b border-b-gray-500 px-2">
          <Search className="w-10" />
          <BaseSelect<SearchOption>
            defaultValue={selectedType}
            handleChangeOption={(option: SearchOption) => {
              if (option) setSelectedType(option);
            }}
            options={searchOptions}
            customStyles={{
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
                setQuery(null);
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
        {query && searchResultsQ?.data?.results.length === 0 && (
          <p className="py-6 text-center text-sm">No results for {query}</p>
        )}
        {searchResultsQ.isLoading && !searchResultsQ.isError
          ? [1, 2, 3, 4].map((item) => <SearchCardSkeleton key={item} />)
          : query &&
            searchResultsQ.data &&
            searchResultsQ.data?.total_results > 0 && (
              <div className="max-h-[60vh] overflow-y-auto py-4">
                <div className="px-2">
                  {searchResultsQ?.data?.results?.map((result) =>
                    "known_for_department" in result ? (
                      <PersonSearchCard
                        key={result.id}
                        result={result}
                        onSelect={handleClose}
                      />
                    ) : "vote_average" in result ? (
                      <MediaSearchCard
                        result={result}
                        key={result.id}
                        onSelect={handleClose}
                      />
                    ) : null,
                  )}
                </div>
              </div>
            )}
      </div>
    </div>
  );
};

export default ModalSearch;
