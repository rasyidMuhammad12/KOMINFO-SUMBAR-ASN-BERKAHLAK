// src/components/Loader.jsx
import { useRef, useEffect } from "react";
import LoadingBar from "react-top-loading-bar";

const Loader = ({ isLoading }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (isLoading) {
      ref.current.continuousStart();
    } else {
      ref.current.complete();
    }
  }, [isLoading]);

  return <LoadingBar color="#AD2426" ref={ref} height={3} />;
};

export default Loader;
