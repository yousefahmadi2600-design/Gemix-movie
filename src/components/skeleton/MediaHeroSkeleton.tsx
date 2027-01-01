import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import skeletonBackdrop from "../../assets/images/skeletonBackdrop.webp";
const MediaHeroSkeleton = () => {
  return (
    <SkeletonTheme baseColor="#D6D6D6" highlightColor="#EEEEEE">
      <div
        className="relative h-screen w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `
               linear-gradient(to bottom , transparent, transparent, transparent,transparent, transparent,rgba(255,243,225,0.1),rgba(255,243,225,0.4),white),
                url(${skeletonBackdrop})
       `,
        }}
      >
        <div className="absolute top-4/10 left-1/20 w-100">
          <Skeleton width={400} height={100} className="mb-5" />
          <Skeleton width={250} className="mb-5" />
          <Skeleton width={250} className="mb-5" />
          <div className="flex gap-3">
            <Skeleton width={80} height={20} className="mb-5" />
            <Skeleton width={80} height={20} className="mb-5" />
            <Skeleton width={80} height={20} className="mb-5" />
          </div>
          <div className="flex gap-2">
            <Skeleton borderRadius={24} width={100} height={40} />
            <Skeleton circle width={40} height={40} />
            <Skeleton circle width={40} height={40} />
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
};

export default MediaHeroSkeleton;
