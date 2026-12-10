import { movieGenOptions, tvGenOptions } from "../../constants/genres";
import type { Genres } from "../types";

export const findGens = (type: string, genIds: number[]): Genres | [] => {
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
