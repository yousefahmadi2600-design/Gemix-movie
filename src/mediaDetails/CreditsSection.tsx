import { useState } from "react";
import type { Cast, Crew } from "../types";
import CreditsCard from "../components/mediaDetails/CreditsCard";
import { ChevronDown } from "lucide-react";
import CreditsCardSkeleton from "../components/skeleton/CreditsCardSkeleton";
type Props = {
  mediaCredits: Cast[] | Crew[] | undefined;
  title: string;
  isLoading: boolean;
};
const CreditsSection = ({ mediaCredits, title, isLoading }: Props) => {
  const [isAllVisible, setIsAllVisible] = useState<boolean>(false);
  const smallSlice: Cast[] | Crew[] | undefined = mediaCredits?.slice(0, 5);
  const bigSlice: Cast[] | Crew[] | undefined = mediaCredits?.slice(0, 15);
  return (
    <div className="py-5">
      <h2 className="py-5 text-3xl font-bold">{title}</h2>
      <ul className="flex flex-wrap gap-4">
        {isLoading?[1,2,3].map((item)=><CreditsCardSkeleton key={item}/>)
        :
        isAllVisible
          ? bigSlice?.map((cast) => (
              <li key={cast.id}>
                <CreditsCard credit={cast} />
              </li>
            ))
          : smallSlice?.map((cast) => (
              <li key={cast.id}>
                <CreditsCard credit={cast} />
              </li>
            ))}
      </ul>
      {mediaCredits && mediaCredits.length > 5 && !isAllVisible && (
        <button
          onClick={() => setIsAllVisible(!isAllVisible)}
          className="hover:bg-primary/60 hover:shadow-primary hover:text-cream my-4 flex h-9 w-30 items-center justify-center gap-2 rounded-full border border-gray-400 shadow-md transition-all duration-200 hover:cursor-pointer"
        >
          More <ChevronDown className="hover:stroke-cream" />
        </button>
      )}
    </div>
  );
};

export default CreditsSection;
