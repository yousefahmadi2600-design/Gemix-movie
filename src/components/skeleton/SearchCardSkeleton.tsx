import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
const SearchCardSkeleton = () => {
  return (
    <SkeletonTheme baseColor="#D6D6D6" highlightColor="#EEEEEE">
      <div className="flex gap-5 px-4 py-2">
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
            <Skeleton
              baseColor="#D6D6D6"
              highlightColor="#EEEEEE"
              width={100}
            />
          </div>
          <div>
            <Skeleton baseColor="#D6D6D6" highlightColor="#EEEEEE" width={60} />
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
};

export default SearchCardSkeleton;
