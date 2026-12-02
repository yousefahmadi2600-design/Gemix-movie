import { imgUrl } from "../services/api";
import noPoster from "../assests/images/noPoster.webp";
export const makeImgUrl = (path: string | null, size = "w400"): string => {
  if (path === null) {
    return noPoster;
  } else {
    const url = `${imgUrl}${size}/${path}`;
    return url;
  }
};
