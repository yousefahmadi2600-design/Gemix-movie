import { Bookmark, Heart, UserSquare } from "lucide-react";
import useAccount from "../hooks/useAccount";
import useAuth from "../hooks/useAuth";
import { makeImgUrl } from "../utils/makeImgUrl";
import { useState } from "react";

const MySpace = () => {
  const context = useAuth();
  const { data: account } = useAccount(context.session);
  const navList = [
    { icon: <Bookmark className="size-5 fill-white" />, name: "Watchlist" },
    { icon: <Heart className="size-5 fill-white" />, name: "Favorites" },
  ];
  const [activeList, setActiveList] = useState<string>("Watchlist");
  return (
    <main className="pt-20">
      <section className="container mx-auto flex w-full gap-4 py-10">
        <div className="flex items-center">
          {account && account.background_image !== "" && (
            <img
              className="h-30 w-30 rounded-full object-cover"
              src={makeImgUrl(account.background_image)}
              alt="background_image"
            />
          )}
          {account?.background_image === "" && (
            <div className="flex h-30 w-30 items-center justify-center rounded-full bg-blue-500">
              <UserSquare className="size-9 stroke-white" />
            </div>
          )}
        </div>
        <div>
          <h2 className="text-sm font-semibold">YOUR SPACE</h2>
          <h1 className="py-3 text-5xl font-extrabold">{account?.username}</h1>
          <ul className="flex gap-3 font-medium [&>li+li]:before:mx-2 [&>li+li]:before:content-['·']">
            <li>{"0"} in watchlist</li>
            <li>{"0"} watched</li>
            <li>{"0"} favorites</li>
          </ul>
        </div>
      </section>
      <section className="bg-primary text-cream flex h-14 w-full items-center">
        <div className="container mx-auto">
          <ul className="flex gap-8">
            {navList.map((item) => (
              <li
                className={`${activeList === item.name ? "border-b-3" : "border-b-0"}`}
              >
                <button
                  className="flex gap-2 py-2 hover:cursor-pointer"
                  onClick={() => setActiveList(item.name)}
                >
                  {item.icon}
                  <p>{item.name}</p>
                  {"0"} &nbsp;
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section></section>
    </main>
  );
};

export default MySpace;
