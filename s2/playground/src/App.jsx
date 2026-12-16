import "./day03/destructure.js"
import CarInfo from "./day03/CarInfo.jsx";
import CarList from "./day03/CarList.jsx";
import Badge from "./day03/Badge.jsx";
import Price from "./day03/Price.jsx";
import Profile from "./day03/Profile.jsx";
import Panel from "./day03/Panel.jsx";

const cars = [
  { id: 1, color: "red", brand: "람보르기니" },
  { id: 2, color: "gray", brand: "포르쉐" },
  { id: 3, color: "black", brand: "마쉐라티" },
];

const user = { name: "홍길동", age: 20};

function App() {
  console.log("App 그린다");
  return (
    <div>
      <CarInfo id={1} color="red" brand="람보르기니" />
      <CarInfo id={2} color="gray" brand="포르쉐" />
      
      <Panel title = "자동차 목록">
        <CarList cars={cars} />
      </Panel>
      <hr />
    
      <Badge text="신규"/>
      <Price value={3000} />
      <Price value={3000 * 2} />
      <Profile user={user} />
    </div>
  );
}
 

export default App;