import { LogIn, Settings, UserPlus } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
type Props = {
  handleClose: () => void;
};
const ModalUser = ({ handleClose }: Props) => {
  const links = [
    { to: "/signup", icon: <LogIn />, name: "Log in" },
    { to: "/signup", icon: <UserPlus />, name: "Sign up" },
    { to: "/setting", icon: <Settings />, name: "Settings" },
  ];
  const divRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (divRef.current && !divRef.current.contains(e.target as Node)) {
        handleClose();
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => {
      document.removeEventListener("mousedown", handleClick);
    };
  }, []);
  return (
    <div
      ref={divRef}
      className="bg-background border-primary/70 absolute top-12 right-0 w-50 rounded-lg border p-1 text-black"
    >
      <ul>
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
      </ul>
    </div>
  );
};

export default ModalUser;
