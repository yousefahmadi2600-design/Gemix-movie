import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
const SearchCardSkeleton = () => {
  return (
    <div className="flex gap-5 py-2 px-4">
      <Skeleton
        baseColor="#D6D6D6"
        highlightColor="#EEEEEE"
        width={52}
        height={80}
      />
      <div className="flex w-full justify-between">
        <div>
          <Skeleton
            className="mb-3"
            baseColor="#D6D6D6"
            highlightColor="#EEEEEE"
            width={110}
          />
          <Skeleton baseColor="#D6D6D6" highlightColor="#EEEEEE" width={100} />
        </div>
        <div>
          <Skeleton baseColor="#D6D6D6" highlightColor="#EEEEEE" width={60} />
        </div>
      </div>
    </div>
  );
};

export default SearchCardSkeleton;
