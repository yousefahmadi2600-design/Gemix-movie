import type { MixedPerson, PersonBase } from "../../types";
import { makeImgUrl } from "../../utils/makeImgUrl";
import noProfile from "../../assets/images/noProfile.webp";
import { Link } from "react-router-dom";
type Props = {
  person: PersonBase | MixedPerson;
};
const PersonCard = ({ person }: Props) => {
  const profileUrl = person.profile_path
    ? makeImgUrl(person.profile_path)
    : noProfile;

  return (
    <Link
      to={`/person/${person.id}`}
      className="group my-4 aspect-2/4 rounded-xl hover:cursor-pointer"
    >
      <div className="group-hover:shadow-primary border-primary h-5/6 w-full overflow-hidden rounded-xl shadow-lg transition-all duration-400 group-hover:border">
        <img
          alt={`${person.name} poster`}
          src={profileUrl}
          className="h-full w-full object-cover transition-all duration-200 group-hover:scale-110"
        />
      </div>
      <div className="pt-2">
        <p className="line-clamp-1 text-[15px] font-semibold text-gray-950">
          {person.name}
        </p>
        <p>{person.known_for_department}</p>
      </div>
    </Link>
  );
};

export default PersonCard;
