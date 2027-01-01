import Skeleton, { SkeletonTheme } from "react-loading-skeleton";

const CreditsCardSkeleton = () => {
  return (
    <SkeletonTheme baseColor="#D6D6D6" highlightColor="#EEEEEE">
      <div className="flex h-14 w-70 animate-pulse items-center gap-3 overflow-hidden rounded-full border-2 border-gray-300">
        <Skeleton width={54} height={54} borderRadius={54} />
        <div>
          <Skeleton width={130} height={16} />
          <Skeleton width={130} height={16} />
        </div>
      </div>
    </SkeletonTheme>
  );
};

export default CreditsCardSkeleton;
