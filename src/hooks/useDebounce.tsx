import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { getSearchResults } from "../services/getSearchResults";
import type { SearchOption } from "../types";

const useDebounce = (selectedType:SearchOption) => {
  const [query, setQuery] = useState<string | null>(null);
  const [debounceQuery, setDebounceQuery] = useState<string | null>(null);
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceQuery(query);
    }, 500);
    return () => clearTimeout(timer);
  }, [query]);
  const { data: searchResults } = useQuery({
    queryFn: () => getSearchResults(selectedType.value, debounceQuery!),
    queryKey: [selectedType.value, debounceQuery],
    enabled: !!debounceQuery,
  });
  return { query, setQuery, searchResults };
};

export default useDebounce;
