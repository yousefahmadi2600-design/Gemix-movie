import { LogIn, LogOut, Settings, UserCircle } from "lucide-react";
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import type { UserDetails } from "../types";
import useHandleEscape from "../hooks/useHandleEscape";
import { makeImgUrl } from "../utils/makeImgUrl";
type Props = {
  handleClose: () => void;
  session: string | null;
  account: UserDetails | undefined;
  userRef: React.RefObject<HTMLButtonElement | null>;
};
const UserDropdown = ({ handleClose, session, account, userRef }: Props) => {
  const linksNoUser = [
    { to: "/login", icon: <LogIn />, name: "Log in" },
    { to: "/setting", icon: <Settings />, name: "Settings" },
  ];
  const linksWithUser = [
    {
      to: "/mySpace",
      icon: <UserCircle />,
      name: "My space",
    },
    { to: "/setting", icon: <Settings />, name: "Settings" },
  ];
  const links = session ? linksWithUser : linksNoUser;
  const divRef = useRef<HTMLDivElement>(null);
  useHandleEscape(handleClose);
  useEffect(() => {
    const handleClick = (e: PointerEvent) => {
      if (
        divRef.current &&
        !divRef.current.contains(e.target as Node) &&
        !userRef.current?.contains(e.target as Node)
      ) {
        handleClose();
      }
    };
    document.addEventListener("pointerdown", handleClick);
    return () => {
      document.removeEventListener("pointerdown", handleClick);
    };
  }, []);

  return (
    <div
      ref={divRef}
      className="bg-background border-primary/70 absolute top-12 right-0 w-50 rounded-lg border p-1 text-black"
    >
      <ul>
        {session && (
          <li className="mb-1 flex items-center gap-2 border-b border-b-gray-500 px-2 py-2">
            {account?.background_image === "" && (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-white">
                {account?.username.slice(0, 1).toUpperCase()}
              </div>
            )}
            {account && account.background_image !== "" && (
              <img
                alt="background_image"
                className="h-10 w-10 rounded-full object-cover"
                src={makeImgUrl(account.background_image)}
              />
            )}

            <p className="truncate">{account?.username}</p>
          </li>
        )}

        {links.map((link) => (
          <li
            key={link.to}
            className="hover:bg-primary hover:text-cream rounded-lg transition-all duration-300"
          >
            <Link to={link.to} className="flex h-full w-full gap-2 p-2">
              {link.icon}
              <p>{link.name}</p>
            </Link>
          </li>
        ))}
        {session && (
          <li className="mt-1 border-t border-gray-500">
            <button
              onClick={() => {}}
              className="hover:bg-primary hover:text-cream mt-1 flex w-full gap-2 rounded-lg p-2 transition-all duration-300 hover:cursor-pointer"
            >
              <LogOut />

              <p>Log out</p>
            </button>
          </li>
        )}
      </ul>
    </div>
  );
};

export default UserDropdown;
