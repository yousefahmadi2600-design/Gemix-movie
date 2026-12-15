import { Search, User2 } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import Button from "../ui/Button";
import { useState } from "react";
import ModalSearch from "../ModalSearch";
import UserDropdown from "../UserDropdown";

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isUserOpen, setIsUserOpen] = useState<boolean>(false);
  const handleSearchClick = (): void => {
    setIsSearchOpen(false);
  };
  const handleUserClose = (): void => {
    setIsUserOpen(false);
  };
  const links = [
    { to: "/", label: "Home" },
    { to: "/movies", label: "Movies" },
    { to: "/tvs", label: "Series" },
    { to: "/login", label: "Explore" },
    { to: "/login", label: "My Space" },
  ];

  return (
    <>
      <header className="text-cream fixed right-0 left-0 z-30 flex items-center border-b border-b-gray-400 bg-black/30 px-14 py-4 backdrop-blur-sm">
        <Link to={"/"} className="text-primary pr-10 text-lg font-semibold">
          GEMIX
        </Link>
        <nav className="flex-1">
          <ul className="flex space-x-5">
            {links.map((link) => (
              <li key={link.label}>
                <NavLink
                  end={link.to === "/"}
                  to={link.to}
                  className={({ isActive }) =>
                    `${isActive ? "border-b-primary border-b-2" : ""}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="relative flex gap-2">
          <Button handleClick={handleSearchClick}>
            <Search className="stroke-cream" />
          </Button>
          <Button handleClick={() => setIsUserOpen((prev) => !prev)}>
            <User2 className="stroke-cream" />
          </Button>
          {isUserOpen && <UserDropdown handleClose={handleUserClose} />}
        </div>
      </header>
      {isSearchOpen && <ModalSearch handleClose={handleSearchClick} />}
    </>
  );
};

export default Header;
