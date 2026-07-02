import "./App.css";
import { FirstComponent } from "./FirstComponent";
import FourthComponent from "./FourthComponent";
import SecondComponent from "./SecondComponent";
import ThirdComponent from "./ThirdComponent";

function App() {
  return (
    <>
      <FirstComponent />
      <SecondComponent />
      <ThirdComponent label="Hello" color="lightblue" />
      <FourthComponent />
    </>
  );
}

export default App;
