import { useState, useEffect, useRef } from "react";
import "./chat.css";
import ChatBox from "./day07/ChatBox";
import ClickGuard from "./day07/ClickGuard";
import NameMemo from "./day07/NameMemo";
import SearchBox from "./day07/SearchBox";



function App() {
  console.log("App 그린다");
  return (
    <div>
      <ChatBox />
      <ClickGuard />
      <NameMemo />
      <SearchBox />
      <ProfileForm />
    </div>
  );
}
 
export default App;