import { Outlet } from "react-router-dom";
import Header from "../components/navigation/Header";

const HeaderOnlyLayout = () => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
};

export default HeaderOnlyLayout;
