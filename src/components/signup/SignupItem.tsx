import type React from "react";
type Props = {
  title: string;
  icon: React.JSX.Element;
};
const SignupItem = ({ title, icon }: Props) => {
  return (
    <div className="text-cream flex flex-col items-center justify-center space-y-2 rounded-2xl border-2 border-[#6a0e1c] bg-[#38090f] py-7">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#731221] bg-[#45070f]">
        {icon}
      </div>
      <p className="text-center text-sm font-semibold">{title}</p>
    </div>
  );
};

export default SignupItem;
