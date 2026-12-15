import Lists from "./day02/Lists.jsx";
import { Rules } from "./day02/Rules.jsx";
import Cond from "./day02/Cond.jsx"


function App() {
  console.log("App 그린다");
  return (
    <div>
      <Rules />
      <Cond />
      <Lists />
    </div>
  );
}

export default App;