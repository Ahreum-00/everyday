import { useState, useReducer } from "react";
import MoneyBook from "./day09/MoneyBook";

export const CATEGORIES = ["식비", "교통", "문화", "월급", "용돈"];



function App() {
  console.log("App 그린다");
  return (
    <div>
      <MoneyBook />

    </div>
  );
}
 
export default App;