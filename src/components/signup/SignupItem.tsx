import { Eye } from "lucide-react";
type Props = {
  title: string;
};
const SignupItem = ({ title }: Props) => {
  return (
    <div className="text-cream py-7 space-y-2 place-content-center place-items-center rounded-2xl border-2 border-[#6a0e1c] bg-[#38090f]">
      <div className="place-content-center place-items-center rounded-2xl border border-[#731221] bg-[#45070f] p-3">
        <Eye className="size-8 stroke-[#ecb0a8]" />
      </div>
      <p className="text-center font-semibold text-sm">{title}</p>
    </div>
  );
};

export default SignupItem;
