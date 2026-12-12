import { movieGenOptions, tvGenOptions } from "../../constants/genres";
import type { GenOptions } from "../types";
export const findGens = (type: string, genIds: number[]): GenOptions | [] => {
  if (type === "movie") {
    return movieGenOptions.filter((genre) =>
      genIds?.some((genID) => genID === genre.value),
    );
  }
  if (type === "tv") {
    return tvGenOptions.filter((genre) =>
      genIds?.some((genID) => genID === genre.value),
    );
  } else return [];
};
