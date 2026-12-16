import type { ReactNode } from "react";
export type Props = React.ComponentProps<"button"> & {
  children: ReactNode;
  handleClick?: () => void;
};
const Button = ({ children, handleClick, ...props }: Props) => {
  return (
    <button
      className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-400 bg-white/10 transition-colors duration-100 hover:cursor-pointer hover:bg-white/20"
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
