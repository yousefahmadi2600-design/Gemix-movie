import { Link } from "react-router-dom";
import { makeImgUrl } from "../../utils/makeImgUrl";
import type { Cast, Crew } from "../../types";
import noProfile from "../../assets/images/noProfile.webp";
type Props = {
  credit: Crew | Cast;
};
const CreditsCard = ({ credit }: Props) => {
  const subtitle =
    credit.role === "cast" ? `as ${credit.character}` : credit.job;
  return (
    <Link
      to={`/person/${credit.id}`}
      className="hover:bg-primary/60 hover:text-cream hover:shadow-primary flex h-14 w-70 gap-3 overflow-hidden rounded-full border border-gray-700 transition-all duration-200 hover:shadow-md"
    >
      <img
        alt={`${credit.name}`}
        src={credit.profile_path ? makeImgUrl(credit.profile_path) : noProfile}
        className="h-14 w-13.5 rounded-full object-cover"
      />
      <div>
        <h3 className="truncate font-semibold">{credit.name}</h3>
        <p className="text-sm text-gray-400">{subtitle}</p>
      </div>
    </Link>
  );
};

export default CreditsCard;
