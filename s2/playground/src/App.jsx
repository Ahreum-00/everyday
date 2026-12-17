import { useState } from "react";
import Counter from "./day04/Counter.jsx";
import NameTag from "./day04/NameTag.jsx";
import Notice from "./day04/Notice.jsx";
import Order from "./day04/Order.jsx"
import Basket from "./day04/Basket.jsx";
import Snapshot from "./day04/Snapshot.jsx";
import Members from "./day04/Members.jsx";

export const users = [
  { id: 1, name: "김철수", age: 20 },
  { id: 2, name: "이영희", age: 21 },
  { id: 3, name: "박민수", age: 22 },
];


function App() {
  console.log("App 그린다");
  return (
    <div>
      <Counter />
      <NameTag />
      <Notice />
      <Order />
      <Basket />
      <Snapshot />
      <Members />
    </div>
  );
}

export default App;