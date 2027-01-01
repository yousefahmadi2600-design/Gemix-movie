import Skeleton, { SkeletonTheme } from "react-loading-skeleton";

const EpisodeCardSkeleton = () => {
  return (
    <SkeletonTheme baseColor="#D6D6D6" highlightColor="#EEEEEE">
      <div className="flex gap-3 p-2">
        <Skeleton width={160} height={96} borderRadius={12} />
        <div className="flex w-full justify-between">
          <div>
            <Skeleton width={150} height={20} className="my-2" />
            <Skeleton width={300} count={2} />
          </div>
          <Skeleton width={100} />
        </div>
      </div>
    </SkeletonTheme>
  );
};

export default EpisodeCardSkeleton;
