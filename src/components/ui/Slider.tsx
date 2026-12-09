import { Swiper } from "swiper/react";
import {
  Navigation,
  Pagination,
  Scrollbar,
  A11y,
  Autoplay,
} from "swiper/modules";
import type { ReactNode } from "react";
import type { SwiperProps } from "swiper/react";
type Props = SwiperProps & {
  children: ReactNode;
};
const Slider = ({ children, ...props }: Props) => {
  return (
    <Swiper
      className="px-3!"
      modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
      scrollbar={{ draggable: true }}
      {...props}
    >
      {children}
    </Swiper>
  );
};

export default Slider;
