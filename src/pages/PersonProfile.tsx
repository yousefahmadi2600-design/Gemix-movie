import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { useRef, useState } from "react";
import { getPersonCombinedCredits } from "../services/getPersonCombinedCredits";
import MediaCard from "../components/MediaCard";
import ModalDetails from "../components/ModalDetails";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { MixedMedia } from "../types";
import useScrollTop from "../hooks/useScrollTop";
import MediaCardSkeleton from "../components/skeleton/MediaCardSkeleton";
import ProfileSection from "../components/personProfile/ProfileSection";
const PersonProfile = () => {
  const { id } = useParams();
  const personId = Number(id);
  const { data: personCredits, isLoading } = useQuery({
    queryFn: () => getPersonCombinedCredits(personId),
    queryKey: ["person_medias", personId],
  });
  const [isMediaOpen, setIsMediaOpen] = useState<boolean>(false);
  const [activeMedia, setActiveMedia] = useState<MixedMedia | null>(null);
  const [numVisibleCredits, setNumVisibleCredits] = useState<number>(14);
  const creditsSlice = personCredits?.cast.slice(0, numVisibleCredits);
  const handleCloseMedia = (): void => {
    setIsMediaOpen(false);
  };
  const CreditsSectionRef = useRef<HTMLDivElement>(null);

  useScrollTop();

  return (
    <main className="container mx-auto pt-30">
      <ProfileSection personId={personId} personCredits={personCredits} />

      <div ref={CreditsSectionRef} className="scroll-mt-24 py-4">
        <h2 className="py-3 text-2xl font-semibold">Movies & Shows</h2>
        <div className="grid grid-cols-7 gap-4">
          {isLoading
            ? [1, 2, 3, 4, 5, 6, 7].map((item) => (
                <MediaCardSkeleton key={item} />
              ))
            : creditsSlice?.map((cast) => (
                <button
                  key={cast.id}
                  onClick={() => {
                    setActiveMedia(cast);
                    setIsMediaOpen(true);
                  }}
                >
                  <MediaCard media={cast} />
                </button>
              ))}
        </div>
        {personCredits && 14 < personCredits?.cast.length && (
          <button
            onClick={() => {
              if (numVisibleCredits < personCredits?.cast.length)
                setNumVisibleCredits((prev) => prev + 14);
              if (numVisibleCredits > personCredits?.cast.length) {
                setNumVisibleCredits(14);
                CreditsSectionRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }
            }}
            className="hover:bg-primary/60 hover:shadow-primary hover:text-cream my-4 flex h-9 items-center justify-center gap-2 rounded-full border border-gray-400 px-4 shadow-md transition-all duration-200 hover:cursor-pointer"
          >
            {`${numVisibleCredits < personCredits?.cast.length ? `Load More` : `Show Less`}`}

            {numVisibleCredits < personCredits?.cast.length ? (
              <ChevronDown className="hover:stroke-cream" />
            ) : (
              <ChevronUp className="hover:stroke-cream" />
            )}
          </button>
        )}
      </div>
      {isMediaOpen && activeMedia && (
        <ModalDetails handleCloseMedia={handleCloseMedia} media={activeMedia} />
      )}
    </main>
  );
};

export default PersonProfile;
