import { useEffect } from "react";

const useHandleEscape = (callBackFn: () => void): void => {
  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") {
        callBackFn();
      }
    };
    document.addEventListener("keydown", handleKeydown);
    return () => {
      document.removeEventListener("keydown", handleKeydown);
    };
  }, [callBackFn]);
};

export default useHandleEscape;
