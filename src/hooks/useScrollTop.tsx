import { useEffect } from "react";
import { useParams } from "react-router-dom";

const useScrollTop = () => {
  const params = useParams();
  return useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [params]);
};

export default useScrollTop;
