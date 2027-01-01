import { useQuery } from "@tanstack/react-query";
import { getEpisodes } from "../services/getEpisodes";

const useEpisodes = (
  seriesId: number,
  seasonNum: number,
  { enabled = false }: { enabled: boolean },
) => {
  const { data,isLoading } = useQuery({
    queryFn: () => getEpisodes(seriesId, seasonNum),
    queryKey: [seriesId, seasonNum],
    enabled,
  });
  return { data,isLoading };
};

export default useEpisodes;
