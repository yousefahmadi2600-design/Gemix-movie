import { useParams } from "react-router-dom";
import useMediaDetails from "../hooks/useMediaDetails";
import useSimilarMedias from "../hooks/useSimilarMedias";
import CardSlider from "../components/ui/CardSlider";
import useMediasByParams from "../hooks/useMediasByParams";
import { useQuery } from "@tanstack/react-query";
import { getMediaCredits } from "../services/getMediaCredits";
import type { MediaType } from "../types";
import CreditsSection from "../mediaDetails/CreditsSection";
import MediaHero from "../components/mediaDetails/MediaHero";
import EpisodeSection from "../components/EpisodeSection";
import useMediaStatus from "../hooks/useMediaStatus";
import useScrollTop from "../hooks/useScrollTop";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
const MediaDetails = () => {
  useScrollTop();
  const { mediaType, id } = useParams();
  const mediaId = Number(id);
  const isMediaType = (value: string | undefined): value is MediaType =>
    value === "movie" || value === "tv";
  if (!isMediaType(mediaType) || !id) {
    return;
  }
  const { data: media, isLoading: mediaIsLoading } = useMediaDetails(
    mediaType,
    mediaId,
  );
  const isMovie = media && "title" in media;
  const { data: similarMedias, isLoading: similarMediasIsLoading } =
    useSimilarMedias(mediaType, mediaId);
  const { data: mediasByGen, isLoading: mediasByGenIsLoading } =
    useMediasByParams(
      mediaType,
      { gen: media?.genres[0]?.id ?? "" },
      { enabled: media?.genres[0]?.name ? true : false },
    );
  const {
    data: mediaCredits,
    isError,
    isLoading: mediaCreditsIsLoading,
  } = useQuery({
    queryFn: () => getMediaCredits(mediaType, mediaId),
    queryKey: ["mediaCredits", mediaId],
  });

  const { watchlistQ, favoritesQ, isFavorite, isWatchlist } = useMediaStatus(
    mediaType,
    mediaId,
  );
  return (
    <main>
      <section>
        <MediaHero
          mediaId={mediaId}
          favRefetch={() => favoritesQ.refetch()}
          watRefetch={() => watchlistQ.refetch()}
          media={media}
          isLoading={mediaIsLoading}
          isError={isError}
          isFavorite={isFavorite}
          isWatchlist={isWatchlist}
        />
      </section>
      <section className="container mx-auto">
        <div>
          <h2 className="py-5 text-3xl font-bold">Overview</h2>
          {mediaIsLoading ? (
            <SkeletonTheme baseColor="#D6D6D6" highlightColor="#EEEEEE">
              <Skeleton height={20} className="my-2" />
              <Skeleton height={20} />
            </SkeletonTheme>
          ) : (
            <h3 className="font-semibold">{media?.overview}</h3>
          )}
        </div>
        {!isMovie && media && (
          <EpisodeSection tvDetails={media} gridLength={2} />
        )}
        <CreditsSection
          isLoading={mediaCreditsIsLoading}
          mediaCredits={mediaCredits?.cast}
          title="Top Cast"
        />

        <CreditsSection
          isLoading={mediaCreditsIsLoading}
          mediaCredits={mediaCredits?.crew}
          title="Top Crew"
        />

        <CardSlider
          isLoading={similarMediasIsLoading}
          list={similarMedias?.results}
        >
          <div className="flex flex-1 items-center">
            <h2 className="p-4 text-2xl font-semibold">More Like This</h2>
          </div>
        </CardSlider>
        <CardSlider
          isLoading={mediasByGenIsLoading}
          list={mediasByGen?.results}
        >
          <div className="flex flex-1 items-center">
            <h2 className="p-4 text-2xl font-semibold">You Might Like</h2>
          </div>
        </CardSlider>
      </section>
    </main>
  );
};

export default MediaDetails;
