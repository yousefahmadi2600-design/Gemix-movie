import Slider from "../ui/Slider";
import { SwiperSlide } from "swiper/react";
import useMedias from "../../hooks/useMedias";
import { makeImgUrl } from "../../utils/makeImgUrl";
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Play,
  Star,
} from "lucide-react";
import Button from "../ui/Button";
import { useRef } from "react";
import { findGens } from "../../utils/findGens";
import type { Swiper as SwiperType } from "swiper/types";
import noBackdrop from "../../assets/images/noBackdrop.webp";
import getMediaInfo from "../../utils/getMediaInfo";
import HomeHeroSkeleton from "../skeleton/HomeHeroSkeleton";
const HomeHero = () => {
  const swiperRef = useRef<SwiperType | null>(null);
  const { data: trendMovies, isLoading } = useMedias("trending/movie/week");
  const movieSlice = trendMovies?.results?.slice(0, 5);
  return (
    <section className="relative h-screen w-full">
      {isLoading && <HomeHeroSkeleton />}
      {movieSlice && movieSlice.length > 0 && (
        <Slider
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          autoplay={{ delay: 3000 }}
          loop={true}
          slidesPerView={1}
          pagination={{ el: ".my-pagination", clickable: true }}
          className="h-full w-full"
          children={movieSlice?.map((movie, index) => (
            <SwiperSlide className="relative" key={index}>
              <div
                className="h-full w-full bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: `
               linear-gradient(to bottom , transparent, transparent, transparent,transparent, transparent,rgba(255,243,225,0.1),rgba(255,243,225,0.4),white),
                url(${movie.backdrop_path ? makeImgUrl(movie.backdrop_path) : noBackdrop})
       `,
                }}
              ></div>
              <div className="pointer-events-none absolute top-0 right-0 bottom-0 left-0 z-10 bg-black/20"></div>

              {
                <div className="absolute top-4/10 left-1/20 z-20 w-100 text-white">
                  <div>
                    <h2 className="w-full py-10 text-center text-5xl">
                      {"title" in movie && movie.title}
                    </h2>
                  </div>
                  <div className="flex gap-2 py-4 text-sm">
                    {movie.vote_average ? (
                      <>
                        <Star className="size-4.5 fill-yellow-400 stroke-yellow-400" />
                        <h3 className="text-yellow-400">
                          {movie.vote_average.toFixed(1)}
                        </h3>
                      </>
                    ) : (
                      <h3 className="text-yellow-400">N/A</h3>
                    )}
                    &nbsp;&middot;&nbsp;
                    {getMediaInfo(movie).year}
                    {findGens("movie", movie?.genre_ids).map((item) => (
                      <h3 key={item.value}>&nbsp;&middot;&nbsp;{item.label}</h3>
                    ))}
                  </div>
                  <div>
                    <h3 className="line-clamp-3">{movie.overview}</h3>
                  </div>
                  <div className="flex gap-2 py-6 text-black">
                    <button className="bg-primary hover:bg-primary/90 shadow-primary/70 flex h-10 w-25 items-center justify-center rounded-3xl text-white shadow-lg hover:cursor-pointer">
                      <Play /> Play
                    </button>
                    <Button>
                      <Bookmark className="stroke-gray-200 p-0.5" />
                    </Button>
                    <Button>
                      <CircleAlert className="stroke-gray-200 p-0.5" />
                    </Button>
                  </div>
                </div>
              }
            </SwiperSlide>
          ))}
        />
      )}
      <div className="absolute right-1/15 bottom-1/4 z-20 flex h-20 gap-2">
        <Button
          children={
            <ChevronLeft
              className="h-full w-full rounded-full stroke-gray-200 p-2"
              onClick={() => {
                swiperRef.current?.slidePrev();
              }}
            />
          }
        />

        <Button
          children={
            <ChevronRight
              className="h-full w-full rounded-full stroke-gray-200 p-2"
              onClick={() => {
                swiperRef.current?.slideNext();
              }}
            />
          }
        />
      </div>
      <div className="absolute right-1/40 bottom-1/7 z-20 flex h-20 w-60">
        <div className="my-pagination"></div>
      </div>
    </section>
  );
};

export default HomeHero;
