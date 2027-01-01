import "react-loading-skeleton/dist/skeleton.css";
import Skeleton from "react-loading-skeleton";
const MediaCardSkeleton = () => {
  return (
    <div className="my-4 aspect-2/4">
      <Skeleton
        baseColor="#D6D6D6"
        highlightColor="#EEEEEE"
        className="mb-2 h-5/6 w-full rounded-lg"
      />
      <Skeleton baseColor="#D6D6D6" highlightColor="#EEEEEE" width={"90%"} />
      <Skeleton baseColor="#D6D6D6" highlightColor="#EEEEEE" width={"50%"} />
    </div>
  );
};

export default MediaCardSkeleton;
