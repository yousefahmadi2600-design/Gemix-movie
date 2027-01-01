import useMedias from "../../hooks/useMedias";
import type { Endpoint } from "../../types";
import CardSlider from "./CardSlider";

type Props = {
  title: string;
  endpoint: Endpoint;
};
const RowSlide = ({ title, endpoint }: Props) => {
  const {
    data,
    // refetch,
    isLoading,
  } = useMedias(endpoint);
  return (
    <CardSlider isLoading={isLoading} list={data?.results}>
      <div className="flex flex-1 items-center">
        <h2 className="p-4 text-2xl font-semibold">{title}</h2>
      </div>
    </CardSlider>
  );
};

export default RowSlide;
