import Skeleton, { SkeletonTheme } from "react-loading-skeleton";

const ProfileSectionSkeleton = () => {
  return (
    <SkeletonTheme baseColor="#D6D6D6" highlightColor="#EEEEEE">
      <Skeleton width={160} height={216} borderRadius={12} className="" />
      <div className="w-full">
        <div className="mb-3 flex gap-4">
          <Skeleton width={200} height={40} />
          <Skeleton circle width={40} height={40} />
        </div>
        <div className="mb-3 flex gap-4">
          <Skeleton width={90} height={60} />
          <Skeleton width={90} height={60} />
          <Skeleton width={160} height={60} />
          <Skeleton width={90} height={60} />
        </div>
        <div>
          <Skeleton count={3} />
        </div>
      </div>
    </SkeletonTheme>
  );
};

export default ProfileSectionSkeleton;
