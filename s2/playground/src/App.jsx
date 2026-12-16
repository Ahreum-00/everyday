import "./day03/destructure.js"
import CarInfo from "./day03/CarInfo.jsx";
import CarList from "./day03/CarList.jsx";
import Badge from "./day03/Badge.jsx";
import Price from "./day03/Price.jsx";
import Profile from "./day03/Profile.jsx";
import Panel from "./day03/Panel.jsx";
import Hello from "./day03/Hello.jsx";
import NameList from "./day03/NameList.jsx";
import Notice from "./day03/Notice.jsx";
import Memo from "./day03/Memo.jsx";

const cars = [
  { id: 1, color: "red", brand: "람보르기니" },
  { id: 2, color: "gray", brand: "포르쉐" },
  { id: 3, color: "black", brand: "마쉐라티" },
];

const user = { name: "홍길동", age: 20};

const customer =[
  { id: 1, ui: "김철수", age: 20 },
  { id: 2, ui: "이영희", age: 21 },
  { id: 3, ui: "박민수", age: 22 },
];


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
      
      <hr />
      <Hello name="홍길동" />
      <Hello name="김철수" />
      <NameList list={customer}/>
      <Notice title="공지">
        <Memo />
      </Notice>
    </div>
  );
}
 

export default App;