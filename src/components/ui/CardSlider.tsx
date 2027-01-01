import { SwiperSlide } from "swiper/react";
import Slider from "./Slider";
import MediaCard from "../MediaCard";
import { useRef, useState, type ReactNode } from "react";
import Button from "./Button";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import ModalDetails from "../ModalDetails";
import { Link } from "react-router-dom";
import type { MovieListItem, TvListItem } from "../../types";
import type { Swiper as SwiperType } from "swiper/types";
import MediaCardSkeleton from "../skeleton/MediaCardSkeleton";
type Props = {
  children: ReactNode;
  list: (MovieListItem | TvListItem)[] | undefined;
  isLoading: boolean;
};
const CardSlider = ({ children, list, isLoading }: Props) => {
  const [activeMedia, setActiveMedia] = useState<MovieListItem | TvListItem>();
  const swiperRef = useRef<SwiperType | null>(null);
  const handleCloseMedia = (): void => {
    setActiveMedia(undefined);
  };
  return (
    <section>
      <div className="mt-6 flex items-center justify-between">
        {children}
        <div className="flex shrink-0 gap-2">
          <Link
            className="text-primary hover:text-primary/80 flex shrink-0 items-center"
            to={""}
          >
            see all
            <ChevronRightIcon className="size-4" />
          </Link>
          <Button
            handleClick={() => {
              swiperRef.current?.slidePrev();
            }}
          >
            <ChevronLeftIcon className="h-full w-full rounded-full p-2" />
          </Button>
          <Button
            handleClick={() => {
              swiperRef.current?.slideNext();
            }}
          >
            <ChevronRightIcon className="h-full w-full rounded-full p-2" />
          </Button>
        </div>
      </div>
      <Slider
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        slidesPerView={7.2}
        spaceBetween={10}
      >
        {isLoading ? (
          <div className="grid grid-cols-7 gap-3">
            {[1, 2, 3, 4, 5, 6, 7].map((item) => (
              <SwiperSlide key={item}>
                <MediaCardSkeleton />
              </SwiperSlide>
            ))}
          </div>
        ) : (
          list?.map((item) => (
            <SwiperSlide key={item.id}>
              <button
                className="block w-full text-left"
                onClick={() => {
                  setActiveMedia(item);
                }}
              >
                <MediaCard media={item} />
              </button>
            </SwiperSlide>
          ))
        )}
      </Slider>
      {activeMedia && (
        <ModalDetails handleCloseMedia={handleCloseMedia} media={activeMedia} />
      )}
    </section>
  );
};

export default CardSlider;
