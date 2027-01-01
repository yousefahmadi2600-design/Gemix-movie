import { Heart } from "lucide-react";
import { makeImgUrl } from "../../utils/makeImgUrl";
import Button from "../ui/Button";
import { useEffect, useRef, useState } from "react";
import { getPerson } from "../../services/getPerson";
import { useQuery } from "@tanstack/react-query";
import type { PersonMediasResponse } from "../../types";
import { getAge } from "../../utils/getAge";
import noProfile from "../../assets/images/noProfile.webp";
import ProfileSectionSkeleton from "../skeleton/ProfileSectionSkeleton";
type Props = {
  personCredits: PersonMediasResponse | undefined;
  personId: number;
};
const ProfileSection = ({ personCredits, personId }: Props) => {
  const { data: person, isLoading } = useQuery({
    queryFn: () => getPerson(personId),
    queryKey: ["person", personId],
  });
  const textRef = useRef<HTMLParagraphElement>(null);
  const [isAllBioVisible, setIsAllBioVisible] = useState<boolean>(false);
  useEffect(() => {
    const textElement = textRef.current;
    if (textElement) {
      setIsAllBioVisible(textElement.scrollHeight > textElement.clientHeight);
    }
  }, []);
  return (
    <div className="flex gap-4">
      {isLoading ? (
        <ProfileSectionSkeleton />
      ) : (
        <>
          <img
            alt={`${person?.name}`}
            src={
              person?.profile_path ? makeImgUrl(person.profile_path) : noProfile
            }
            className="h-54 w-40 rounded-xl"
          />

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
              <dd>
                {person && person.birthday ? getAge(person.birthday) : "_"}
              </dd>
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
        </>
      )}
    </div>
  );
};

export default ProfileSection;
