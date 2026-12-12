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
type Props = {
  children: ReactNode;
  list: (MovieListItem | TvListItem)[] | undefined;
};
const CardSlider = ({ children, list }: Props) => {
  const [isMediaOpen, setIsMediaOpen] = useState(false);
  const [activeMedia, setActiveMedia] = useState<MovieListItem | TvListItem>();
  const swiperRef = useRef<SwiperType | null>(null);
  const handleCloseMedia = (): void => {
    setIsMediaOpen(false);
  };
  return (
    <section>
      <div className="mt-6 flex items-center justify-between">
        {children}
        <div className="flex w-40 gap-2">
          <Link
            className="text-primary hover:text-primary/80 flex shrink-0 items-center"
            to={""}
          >
            see all
            <ChevronRightIcon className="size-4" />
          </Link>
          <Button
            children={
              <ChevronLeftIcon
                className="h-full w-full rounded-full p-2"
                onClick={() => {
                  swiperRef.current?.slidePrev();
                }}
              />
            }
          />
          <Button
            children={
              <ChevronRightIcon
                className="h-full w-full rounded-full p-2"
                onClick={() => {
                  swiperRef.current?.slideNext();
                }}
              />
            }
          />
        </div>
      </div>
      <Slider
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        slidesPerView={7.2}
        spaceBetween={10}
      >
        {list?.map((item) => (
          <SwiperSlide
            onClick={() => {
              setIsMediaOpen(!isMediaOpen);
              setActiveMedia(item);
            }}
          >
            <MediaCard media={item} />
          </SwiperSlide>
        ))}
      </Slider>
      {isMediaOpen && activeMedia && (
        <ModalDetails handleCloseMedia={handleCloseMedia} media={activeMedia} />
      )}
    </section>
  );
};

export default CardSlider;
