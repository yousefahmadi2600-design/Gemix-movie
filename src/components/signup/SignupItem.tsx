import type React from "react";
type Props = {
  title: string;
  icon: React.JSX.Element;
};
const SignupItem = ({ title, icon }: Props) => {
  return (
    <div className="text-cream place-content-center place-items-center space-y-2 rounded-2xl border-2 border-[#6a0e1c] bg-[#38090f] py-7">
      <div className="place-content-center place-items-center rounded-2xl border border-[#731221] bg-[#45070f] p-3">
        {icon}
      </div>
      <p className="text-center text-sm font-semibold">{title}</p>
    </div>
  );
};

export default SignupItem;
