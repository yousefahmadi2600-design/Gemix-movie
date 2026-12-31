import { Search, User2 } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import Button from "../ui/Button";
import { useRef, useState } from "react";
import ModalSearch from "../ModalSearch";
import UserDropdown from "../navigation/UserDropdown";
import useAccount from "../../hooks/useAccount";
import useAuth from "../../hooks/useAuth";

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
    { to: "/explore", label: "Explore" },
    { to: "/mySpace", label: "My Space" },
  ];

  const context = useAuth();
  const { data: account } = useAccount(context.session);
  const userRef = useRef<HTMLButtonElement>(null);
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
                    `${isActive ? "border-b-primary border-b-2" : ""} py-1`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="relative flex gap-2">
          <Button handleClick={() => setIsSearchOpen(!isSearchOpen)}>
            <Search className="stroke-cream" />
          </Button>
          <Button
            ref={userRef}
            handleClick={() => setIsUserOpen((prev) => !prev)}
          >
            {account ? (
              <div className="h-full w-full rounded-full border border-blue-500 p-0.5">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-blue-500">
                  {account.username.slice(0, 1).toUpperCase()}
                </div>
              </div>
            ) : (
              <User2 className="stroke-cream" />
            )}
          </Button>
          {isUserOpen && (
            <UserDropdown
              userRef={userRef}
              account={account}
              session={context.session}
              handleClose={handleUserClose}
            />
          )}
        </div>
      </header>
      {isSearchOpen && <ModalSearch handleClose={handleSearchClick} />}
    </>
  );
};

export default Header;
