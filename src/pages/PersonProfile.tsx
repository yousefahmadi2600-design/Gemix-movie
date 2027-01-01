import { useQuery } from "@tanstack/react-query";
import { getPerson } from "../services/getPerson";
import { useParams } from "react-router-dom";
import { makeImgUrl } from "../utils/makeImgUrl";
import { useEffect, useRef, useState } from "react";
import { getPersonCombinedCredits } from "../services/getPersonCombinedCredits";
import MediaCard from "../components/MediaCard";
import ModalDetails from "../components/ModalDetails";
import Button from "../components/ui/Button";
import { ChevronDown, ChevronUp, Heart } from "lucide-react";
import noProfile from "../assets/images/noProfile.webp";
import type { MixedMedia } from "../types";
import { getAge } from "../utils/getAge";
import useScrollTop from "../hooks/useScrollTop";
import MediaCardSkeleton from "../components/skeleton/MediaCardSkeleton";
const PersonProfile = () => {
  const { id } = useParams();
  const personId = Number(id);
  const { data: person } = useQuery({
    queryFn: () => getPerson(personId),
    queryKey: ["person", personId],
    enabled: !!id,
  });
  const { data: personCredits, isLoading } = useQuery({
    queryFn: () => getPersonCombinedCredits(personId),
    queryKey: ["person_medias", personId],
    enabled: !!id,
  });

  const [isMediaOpen, setIsMediaOpen] = useState<boolean>(false);
  const [activeMedia, setActiveMedia] = useState<MixedMedia | null>(null);
  const [isAllBioVisible, setIsAllBioVisible] = useState<boolean>(false);
  const [numVisibleCredits, setNumVisibleCredits] = useState<number>(14);
  const creditsSlice = personCredits?.cast.slice(0, numVisibleCredits);
  const handleCloseMedia = (): void => {
    setIsMediaOpen(false);
  };
  const textRef = useRef<HTMLParagraphElement>(null);
  const CreditsSectionRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const textElement = textRef.current;
    if (textElement) {
      setIsAllBioVisible(textElement.scrollHeight > textElement.clientHeight);
    }
  }, []);
  useScrollTop();

  return (
    <main className="container mx-auto pt-30">
      <div className="flex gap-4">
        {person && (
          <img
            alt={`${person.name}`}
            src={
              person.profile_path ? makeImgUrl(person.profile_path) : noProfile
            }
            className="h-54 w-40 rounded-xl"
          />
        )}
        <div>
          <h1 className="flex gap-4 text-4xl font-bold">
            {person?.name}
            <Button>
              <Heart />
            </Button>
          </h1>
          <dl className="grid w-200 grid-flow-col grid-rows-2 gap-2 py-4">
            <dt className="text-[12px] text-gray-500">KNOWN FOR</dt>
            <dd>{person?.known_for_department}</dd>
            <dt className="text-[12px] text-gray-500">AGE</dt>
            <dd>{person && person.birthday ? getAge(person.birthday) : "_"}</dd>
            <dt className="col-span-2 text-[12px] text-gray-500">BORN IN</dt>
            <dd className="col-span-2">{person?.place_of_birth}</dd>
            <dt className="text-[12px] text-gray-500">CREDITS</dt>
            <dd>{personCredits?.cast.length}</dd>
          </dl>
          <p
            ref={textRef}
            className={`${isAllBioVisible ? "line-clamp-none" : "line-clamp-3"} font-medium`}
          >
            {person?.biography}
          </p>
          <button
            onClick={() => setIsAllBioVisible((prev) => !prev)}
            className="py-2 hover:cursor-pointer hover:text-gray-600"
          >
            {isAllBioVisible ? "Show less" : "Read more"}
          </button>
        </div>
      </div>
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
