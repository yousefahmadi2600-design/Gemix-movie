import HomeHero from "../components/home/HeroSection";
import TrendSlide from "../components/TrendSlide";
import CardSlider from "../components/ui/CardSlider";
import useMedias from "../hooks/useMedias";
import useScrollTop from "../hooks/useScrollTop";
const Home = () => {
  useScrollTop();
  const {
    data: nowPlayings,
    // refetch: refetchNowPlaying,
    isLoading: isLoadingNowPlaying,
  } = useMedias("movie/now_playing");
  const {
    data: topRateds,
    // refetch: refetchTopRated,
    isLoading: isLoadingTopRated,
  } = useMedias("movie/top_rated");
  return (
    <main>
      <h1 className="sr-only">Discover Movies and TV Shows</h1>
      <HomeHero />
      <div className="container mx-auto">
        <TrendSlide mediaType="movie" />
        <TrendSlide mediaType="tv" />
        <CardSlider isLoading={isLoadingNowPlaying} list={nowPlayings?.results}>
          <div className="flex flex-1 items-center">
            <h2 className="p-4 text-2xl font-semibold">New Releases</h2>
          </div>
        </CardSlider>
        <CardSlider isLoading={isLoadingTopRated} list={topRateds?.results}>
          <div className="flex flex-1 items-center">
            <h2 className="p-4 text-2xl font-semibold">Top Rated Movies</h2>
          </div>
        </CardSlider>
      </div>
    </main>
  );
};

export default Home;
