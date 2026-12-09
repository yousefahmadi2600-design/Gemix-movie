import { Search, User2 } from "lucide-react";
import { NavLink } from "react-router-dom";
import Button from "../ui/Button";
import { useState } from "react";
import ModalSearch from "../ModalSearch";
import ModalUser from "../ModalUser";

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isUserOpen, setIsUserOpen] = useState<boolean>(false);
  const handleSearchClick = (): void => {
    setIsSearchOpen(true);
  };
  const handleUserClick = (): void => {
    setIsUserOpen(true);
  };
  return (
    <>
      <header className="fixed right-0 left-0 z-30 flex items-center border-b border-b-gray-400 bg-black/30 px-14 py-4 text-cream backdrop-blur-sm">
        <div className="text-primary pr-10 text-lg font-semibold">GEMIX</div>
        <div className="flex-1">
          <ul className="flex space-x-5">
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/movies">Movies</NavLink>
            </li>
            <li>
              <NavLink to="/tvs">Series</NavLink>
            </li>
            <li>
              <NavLink to="/login">Explore</NavLink>
            </li>
            <li>
              <NavLink to="/login">My space</NavLink>
            </li>
          </ul>
        </div>
        <div className="flex gap-2">
          <Button handleClick={handleSearchClick}>
            <Search className="stroke-cream" />
          </Button>
          <Button handleClick={handleUserClick}>
            <User2 className="stroke-cream" />
          </Button>
        </div>
      </header>
      {isSearchOpen && <ModalSearch setIsSearchOpen={setIsSearchOpen} />}
      {isUserOpen && <ModalUser setIsUserOpen={setIsUserOpen} />}
    </>
  );
};

export default Header;
