import { Link } from "react-router-dom";
import { makeImgUrl } from "../utils/makeImgUrl";

const PersonSearchCard = ({ result, setIsSearchOpen }) => {
  return (
    <Link
      onClick={() => setIsSearchOpen(false)}
      to={`/person/${result.id}`}
      className="hover:bg-primary/50 group flex gap-5 rounded-xl p-2 transition-all duration-200 hover:text-white"
    >
      {console.log(result)}
      <img
        src={makeImgUrl(result.profile_path)}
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
