import { ChevronDown, Search, TagPlus } from "lucide-react";
import { searchTypes } from "../../constants/explore/searchTypes";
import { motion } from "motion/react";
import BaseSelect from "../ui/BaseSelect";
import {
  sortByMovieOptions,
  sortByTvOptions,
} from "../../constants/sortByOptions";
import { getReleaseSelectStyles } from "../../utils/selectStyles/getReleaseSelectStyles";
import type { Filters, ReleaseOption, SortByOption } from "../../types";
import React, { useState, type SetStateAction } from "react";
import { movieGenOptions, tvGenOptions } from "../../constants/genres";
import {
  releaseFromOptions,
  releaseToOptions,
} from "../../constants/releaseYearOptions";
type Props = {
  filters: Filters;
  onChange: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
  onReset: () => void;
  query: string | null;
  setQuery: React.Dispatch<SetStateAction<string | null>>;
};
const FilterTools = ({
  filters,
  onChange,
  onReset,
  query,
  setQuery,
}: Props) => {
  const { activeType, rating, dateFrom, dateTo, selectedGens, selectedSortBy } =
    filters;
  const [isGenOpen, setIsGenOpen] = useState(false);
  const genres = activeType.value === "movie" ? movieGenOptions : tvGenOptions;
  const percent = ((rating - 0) / (10 - 0)) * 100;

  return (
    <aside className="bg-primary text-cream sticky top-20 h-[88vh] w-76 space-y-4 overflow-y-auto rounded-2xl p-4">
      <p className="font-semibold">Search</p>
      <div className="relative">
        <Search className="absolute top-2.5 left-2 stroke-gray-800" />
        <input
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name..."
          type="text"
          className="bg-cream h-11 w-full rounded-xl pr-4 pl-10 text-black ring-0 outline-0 placeholder:text-gray-700"
        />
      </div>
      <div className="flex rounded-lg bg-red-800 p-1">
        {searchTypes.map((item) => (
          <button
            className="relative px-5 py-2 hover:cursor-pointer"
            key={item.id}
            onClick={() => onChange("activeType", item)}
          >
            {activeType.id === item.id && (
              <motion.div
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="bg-cream absolute inset-0 rounded-lg"
                layoutId="activeTab"
              />
            )}
            <span
              className={`relative z-10 ${activeType.id === item.id ? "text-gray-800" : "text-cream"} font-semibold`}
            >
              {item.label}
            </span>
          </button>
        ))}
      </div>
      {activeType.id !== 3 && !query && (
        <>
          <p className="font-semibold">Sort by</p>
          <BaseSelect<SortByOption>
            options={
              activeType.value === "movie"
                ? sortByMovieOptions
                : sortByTvOptions
            }
            defaultValue={selectedSortBy}
            handleChangeOption={(option) => {
              if (option) onChange("selectedSortBy", option);
            }}
            customStyles={getReleaseSelectStyles<SortByOption>()}
          />
          <p>Release years</p>
          <div className="flex w-full gap-3">
            <div className="flex-1">
              <BaseSelect
                options={releaseFromOptions}
                defaultValue={dateFrom}
                handleChangeOption={(option: ReleaseOption) =>
                  onChange("dateFrom", option)
                }
                customStyles={getReleaseSelectStyles<ReleaseOption>()}
              />
            </div>
            <span> _ </span>
            <div className="flex-1">
              <BaseSelect<ReleaseOption>
                options={releaseToOptions}
                defaultValue={dateTo}
                handleChangeOption={(option: ReleaseOption) =>
                  onChange("dateTo", option)
                }
                customStyles={getReleaseSelectStyles<ReleaseOption>()}
              />
            </div>
          </div>
          <p className="font-semibold">Genre</p>
          <motion.button
            onClick={() => setIsGenOpen((prev) => !prev)}
            className="bg-cream flex h-11 w-full items-center justify-between gap-3 rounded-xl px-3 hover:cursor-pointer"
          >
            <TagPlus className="stroke-gray-800" />
            <p className="flex-1 text-start text-gray-800">
              {selectedGens.length === 0
                ? "Select genres"
                : `${selectedGens.length} selected`}
            </p>
            <motion.div animate={{ rotate: isGenOpen ? 180 : 0 }}>
              <ChevronDown className="stroke-gray-800" />
            </motion.div>
          </motion.button>
          {isGenOpen && (
            <div className="flex flex-wrap gap-2">
              {genres.map((genre) => (
                <motion.button
                  onClick={() => {
                    if (
                      !selectedGens.some(
                        (selectedGen) => selectedGen.value === genre.value,
                      )
                    ) {
                      onChange("selectedGens", [...selectedGens, genre]);
                    } else {
                      onChange(
                        "selectedGens",
                        selectedGens.filter((gen) => gen.value !== genre.value),
                      );
                    }
                  }}
                  whileHover={{ scale: 1.1 }}
                  className={`${selectedGens.some((selectedGen) => selectedGen.value === genre.value) ? "text-cream bg-red-800" : "bg-cream"} shrink-0 rounded-lg px-2 py-1 text-sm text-black hover:cursor-pointer`}
                >
                  {genre.label}
                </motion.button>
              ))}
            </div>
          )}
          <p className="font-semibold">
            Minimum rating &middot; {rating === 0 ? "any" : `${rating}+`}
          </p>
          <input
            type="range"
            className="w-full appearance-none bg-transparent hover:cursor-pointer [&::-moz-range-progress]:h-2 [&::-moz-range-progress]:rounded-full [&::-moz-range-progress]:bg-red-700 [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-red-700 [&::-moz-range-track]:h-2 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:border-2 [&::-moz-range-track]:border-red-700 [&::-moz-range-track]:bg-red-500 [&::-webkit-slider-runnable-track]:h-2 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:border-2 [&::-webkit-slider-runnable-track]:border-red-700 [&::-webkit-slider-runnable-track]:bg-[linear-gradient(to_right,var(--color-red-700)_var(--progress),var(--color-red-500)_var(--progress))] [&::-webkit-slider-thumb]:-mt-2 [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-red-700"
            min={0}
            max={9}
            value={rating}
            onChange={(e) => onChange("rating", Number(e.target.value))}
            style={{ "--progress": `${percent}%` } as React.CSSProperties}
          />

          <button
            onClick={onReset}
            className="mt-2 rounded-lg bg-red-700 px-3 py-1 hover:cursor-pointer hover:bg-red-600"
          >
            Reset all
          </button>
        </>
      )}
    </aside>
  );
};

export default FilterTools;
