import { useEffect } from "react";

const FourthComponent = () => {
  useEffect(() => {
    console.log("FourthComponent mounted");
  }, []);
  return <div>FourthComponent</div>;
};

export default FourthComponent;
