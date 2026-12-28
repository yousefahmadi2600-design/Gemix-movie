import { Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import Home from "../pages/Home";
import MediaDetails from "../pages/MediaDetails";
import PersonProfile from "../pages/PersonProfile";
import Movies from "../pages/Movies";
import Tvs from "../pages/Tvs";
import Login from "../pages/Login";
import { UserProvider } from "../context/UserContext";
import { Toaster } from "react-hot-toast";
import MySpace from "../pages/MySpace";
import HeaderOnlyLayout from "../layouts/HeaderOnlyLayout";
import Explore from "../pages/Explore";

const AppRoutes = () => {
  return (
    <UserProvider>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route
            path="/mediaDetails/:mediaType/:id"
            element={<MediaDetails />}
          />
          <Route path="/person/:id" element={<PersonProfile />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/tvs" element={<Tvs />} />
          <Route path="/explore" element={<Explore />} />
        </Route>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
        </Route>
        <Route element={<HeaderOnlyLayout />}>
          <Route path="/mySpace" element={<MySpace />} />
        </Route>
      </Routes>
      <Toaster />
    </UserProvider>
  );
};

export default AppRoutes;
