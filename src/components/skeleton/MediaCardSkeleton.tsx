import "react-loading-skeleton/dist/skeleton.css";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
const MediaCardSkeleton = () => {
  return (
    <SkeletonTheme baseColor="#D6D6D6" highlightColor="#EEEEEE">
      <div className="my-4 aspect-2/4">
        <Skeleton
          className="mb-2 h-5/6 w-full rounded-lg"
        />
        <Skeleton width={"90%"} />
        <Skeleton width={"50%"} />
      </div>
    </SkeletonTheme>
  );
};

export default MediaCardSkeleton;
