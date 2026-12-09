import { movieGenres, tvGenres } from "../../constants/genres";
import type { Gens } from "../types";

export const findGens = (type: string, genIds: number[]): Gens | [] => {
  if (type === "movie") {
    return movieGenres.filter((genre) =>
      genIds?.some((genID) => genID === genre.id),
    );
  }
  if (type === "tv") {
    return tvGenres.filter((genre) =>
      genIds?.some((genID) => genID === genre.id),
    );
  } else return [];
};
