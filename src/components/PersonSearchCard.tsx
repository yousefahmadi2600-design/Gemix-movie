import { Link } from "react-router-dom";
import { makeImgUrl } from "../utils/makeImgUrl";
import type { MixedPerson, PersonBase } from "../types";
import noProfile from "../assets/images/noProfile.webp";
type Props = {
  result: PersonBase | MixedPerson;
  onSelect: () => void;
};

const PersonSearchCard = ({ result, onSelect }: Props) => {
  const profileUrl = result.profile_path
    ? makeImgUrl(result.profile_path)
    : noProfile;
  return (
    <Link
      onClick={onSelect}
      to={`/person/${result.id}`}
      className="hover:bg-primary/50 group flex gap-5 rounded-xl p-2 transition-all duration-200 hover:text-white"
    >
      <img
        alt={`${result.name}`}
        src={profileUrl}
        className="h-20 w-13 rounded-md object-cover shrink-0"
      />
      <div className="flex-1 truncate">
        <p>{result.name}</p>
        <p className="group-hover:text-cream text-sm text-gray-500">
          {result.known_for_department && "_"}
        </p>
      </div>
      <div>
        <div className="flex items-center justify-center rounded-md border border-gray-500 px-2 text-[10px] font-semibold group-hover:border-white">
          PERSON
        </div>
      </div>
    </Link>
  );
};

export default PersonSearchCard;
