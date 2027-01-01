import { useEffect, useRef, useState } from "react";
import { type MovieListItem, type TvListItem, type Filters } from "../types";
import {
  releaseFromOptions,
  releaseToOptions,
} from "../constants/releaseYearOptions";
import FilterTools from "../components/explore/FilterTools";
import { searchTypes } from "../constants/explore/searchTypes";
import ModalDetails from "../components/ModalDetails";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getSearchResults } from "../services/getSearchResults";
import useInfiniteMedias from "../hooks/useInfiniteMedias";
import ExploreResults from "../components/explore/ExploreResults";
import useScrollTop from "../hooks/useScrollTop";

const Explore = () => {
  const initialFilters: Filters = {
    selectedSortBy: { value: "popularity.desc", label: "Most Popular" },
    activeType: searchTypes[0]!,
    selectedGens: [],
    rating: 0,
    dateTo: releaseToOptions[0]!,
    dateFrom: releaseFromOptions[0]!,
  };
  const [filters, setFilters] = useState<Filters>(initialFilters);

  const { activeType, rating, dateFrom, dateTo, selectedGens, selectedSortBy } =
    filters;
  const [query, setQuery] = useState<string | null>(null);
  const [debounceQuery, setDebounceQuery] = useState<string | null>(null);
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceQuery(query);
    }, 500);
    return () => clearTimeout(timer);
  }, [query]);
  const searchResultsQ = useInfiniteQuery({
    queryFn: ({ pageParam }) =>
      getSearchResults(activeType.value, debounceQuery!, pageParam),
    queryKey: [activeType.value, debounceQuery],
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    enabled: !!debounceQuery,
  });
  const updateFilters = <K extends keyof Filters>(
    key: K,
    value: Filters[K],
  ): void => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      ...(key === "activeType" && { selectedGens: [] }),
      ...(key === "activeType" && {
        selectedSortBy: { value: "popularity.desc", label: "Most Popular" },
      }),
    }));
  };

  const moviesQ = useInfiniteMedias(
    "movie",
    {
      sort_by: selectedSortBy.value,
      gen: selectedGens.map((gen) => gen.value).join(","),
      ...(activeType.value === "movie" &&
        dateTo.value !== "0" && {
          releaseDateLte: dateTo.value,
        }),
      ...(activeType.value === "movie" &&
        dateFrom.value !== "0" && {
          releaseDateGte: dateFrom.value,
        }),
      voteAvgGte: rating,
      ...(activeType.value === "tv" &&
        dateTo.value !== "0" && {
          airDateLte: dateTo.value,
        }),
      ...(activeType.value === "tv" &&
        dateFrom.value !== "0" && {
          airDateGte: dateFrom.value,
        }),
    },
    {
      enabled: activeType.value === "movie",
    },
  );

  const tvsQ = useInfiniteMedias(
    "tv",
    {
      sort_by: selectedSortBy.value,
      gen: selectedGens.map((gen) => gen.value).join(","),
      ...(activeType.value === "movie" &&
        dateTo.value !== "0" && {
          releaseDateLte: dateTo.value,
        }),
      ...(activeType.value === "movie" &&
        dateFrom.value !== "0" && {
          releaseDateGte: dateFrom.value,
        }),
      voteAvgGte: rating,
      ...(activeType.value === "tv" &&
        dateTo.value !== "0" && {
          airDateLte: dateTo.value,
        }),
      ...(activeType.value === "tv" &&
        dateFrom.value !== "0" && {
          airDateGte: dateFrom.value,
        }),
    },
    { enabled: activeType.value === "tv" },
  );

  const [activeCard, setActiveCard] = useState<
    MovieListItem | TvListItem | null
  >(null);

  const activeQuery =
    activeType.value === "movie" && !query
      ? moviesQ
      : activeType.value === "tv" && !query
        ? tvsQ
        : searchResultsQ;

  const cardList = activeQuery.data?.pages.flatMap((page) => page.results);
  const fetchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0]?.isIntersecting &&
          !activeQuery.isFetchingNextPage &&
          activeQuery.hasNextPage
        ) {
          activeQuery.fetchNextPage();
        }
      },
      {
        threshold: 0,
      },
    );
    if (fetchRef.current) observer.observe(fetchRef.current);
    return () => observer.disconnect();
  }, []);
  useScrollTop();
  return (
    <main className="flex gap-7 px-10 pt-20">
      <section>
        <FilterTools
          onChange={updateFilters}
          onReset={() => setFilters(initialFilters)}
          filters={filters}
          query={query}
          setQuery={setQuery}
        />
      </section>
      <section className="flex-1">
        <ExploreResults
          list={cardList}
          isLoading={activeQuery.isLoading}
          isError={activeQuery.isError}
          onRefetch={activeQuery.refetch}
          totalResults={activeQuery.data?.pages[0]?.total_results}
          filters={filters}
          setActiveCard={setActiveCard}
          query={query}
        />
        <div ref={fetchRef}></div>
      </section>
      {activeCard && (
        <ModalDetails
          media={activeCard}
          handleCloseMedia={() => setActiveCard(null)}
        />
      )}
    </main>
  );
};

export default Explore;
