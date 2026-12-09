import { imgUrl } from "../services/api";
export const makeImgUrl = (path: string, size = "w400"): string => {
  const url = `${imgUrl}${size}/${path}`;
  return url;
};
