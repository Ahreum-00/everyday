import { useState, useEffect} from "react";
import TitleCounter from "./day06/TitleCounter.jsx";
import UserLoader from "./day06/UserLoader.jsx";
import Countdown from "./day06/Countdown.jsx";
import MemoBox from "./day06/MemoBox.jsx";
import ReCall from "./day06/ReCall.jsx";

function App() {
  console.log("App 그린다");
  const [show, setShow] = useState(true);

  return (
    <div>
      <TitleCounter />
      <UserLoader />
      <Countdown />
      <button onClick={() => setShow((prev) => !prev)}>
        카운트다운 끄기 · 켜기
      </button>
      {show && <Countdown />}      
      <MemoBox />
      <hr />
      <ReCall />
    </div>
  );
}

export default App;