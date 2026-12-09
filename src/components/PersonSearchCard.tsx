import { Link } from "react-router-dom";
import { makeImgUrl } from "../utils/makeImgUrl";
import type React from "react";
import type { SetStateAction } from "react";
import type { MixedPerson, PersonBase } from "../types";
import noProfile from "../assets/images/noProfile.webp";
type Props = {
  result: PersonBase | MixedPerson;
  setIsSearchOpen: React.Dispatch<SetStateAction<boolean>>;
};
const PersonSearchCard = ({ result, setIsSearchOpen }: Props) => {
  return (
    <Link
      onClick={() => setIsSearchOpen(false)}
      to={`/person/${result.id}`}
      className="hover:bg-primary/50 group flex gap-5 rounded-xl p-2 transition-all duration-200 hover:text-white"
    >
      <img
        alt={`${result.name} ${result.known_for_department}`}
        src={result.profile_path ? makeImgUrl(result.profile_path) : noProfile}
        className="h-20 w-13 rounded-md"
      />
      <div className="flex-1">
        <h2>{result.name}</h2>
        <h3 className="group-hover:text-cream text-sm text-gray-500">
          {result.known_for_department}
        </h3>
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
