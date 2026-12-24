import { useState, useReducer } from "react";
import PlanList from "./day08/PlanList";
import PlanBoard from "./day08/PlanBoard";
import ShoppingList from "./day08/ShoppingList";

export const EMPTY = { content: "", time: "", place: "" };

function App() {
  console.log("App 그린다");
  return (
    <div>
      <PlanList />
      <PlanBoard />
      <hr />
      <ShoppingList />

    </div>
  );
}
 
export default App;