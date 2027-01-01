import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import skeletonBackdrop from "../../assets/images/skeletonBackdrop.webp";
const HomeHeroSkeleton = () => {
  return (
    <SkeletonTheme baseColor="#D6D6D6" highlightColor="#EEEEEE">
      <div className="relative h-full w-full">
        <div
          style={{
            backgroundImage: `
               linear-gradient(to bottom , transparent, transparent, transparent,transparent, transparent,rgba(255,243,225,0.1),rgba(255,243,225,0.4),white),
                url(${skeletonBackdrop})
       `,
          }}
          className="h-full w-full"
        ></div>
        <div className="absolute top-5/10 left-1/20 z-20 w-100">
          <Skeleton width={300} height={50} className="mb-5" />
          <Skeleton className="mb-5" width={240} />
          <Skeleton width={400} className="mb-5" height={100} />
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

export default HomeHeroSkeleton;
