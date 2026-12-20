import { createContext, useState } from "react";
import useLogin from "../hooks/useLoginMutation";
import type { FormData, MovieListItem, Response, TvListItem } from "../types";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import useFavorites from "../hooks/useFavorites";
type Props = {
  children: React.ReactNode;
};
type UserContextType = {
  handleLogin: (formData: FormData) => void;
  session: string | null;
  isPending: boolean;
  favoriteTvs: Response<TvListItem | MovieListItem> | undefined;
  favoriteMovies: Response<TvListItem | MovieListItem> | undefined;
  allFavorites: (TvListItem | MovieListItem)[];
};
export const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({ children }: Props) {
  const navigate = useNavigate();
  const [session, setSession] = useState<string | null>(() =>
    localStorage.getItem("session"),
  );
  const { mutate, isPending } = useLogin();
  function handleLogin(formData: FormData): void {
    mutate(formData, {
      onSuccess: (data) => {
        setSession(data.session_id);
        localStorage.setItem("session", data.session_id);
        navigate("/");
        toast.success(`Welcome ${formData.username}`);
      },
      onError: () => {
        toast.error("Invalid username or password");
      },
    });
  }
  const { data: favoriteMovies } = useFavorites("movie", session);
  const { data: favoriteTvs } = useFavorites("tv", session);
  const allFavorites = (favoriteMovies?.results ?? []).concat(
    favoriteTvs?.results ?? [],
  );
  return (
    <UserContext.Provider
      value={{
        handleLogin,
        session,
        isPending,
        favoriteMovies,
        favoriteTvs,
        allFavorites,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
