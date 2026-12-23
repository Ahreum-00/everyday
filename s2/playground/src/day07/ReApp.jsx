import { useState, useEffect, useRef } from "react";
import "./chat.css";
import ChatBox from "./day07/ChatBox";
import ClickGuard from "./day07/ClickGuard";
import NameMemo from "./day07/NameMemo";
import SearchBox from "./day07/SearchBox";
import ProfileForm from "./day07/ProfileForm.jsx"
import useLocalStorage from "./useLocalStorage.js";


function UserList({members}) {
  
  return(
    <div>
      <ul>
        {members.map((m)=>(
        <li key={m.id}>
          {m.name}({m.phone}){m.email}{m.birth}{m.address}[{m.field}]{m.class}{m.memo}
          {m.agree ? "· 소식 받음" : ""}
          
        </li>
        ))}
      </ul>
    </div>
  )
}



function ClubForm(){
  const [members, setMembers] = useState([]);
  const [nextId, setNextId] = useState(1);
  const [text, setText] = useState("");
  const inputRef = useRef(null);
  

  const [form, setForm] = useState({
  name: "",
  phone: "",
  email: "",
  birth: "",
  address: "",
  class: "",
  memo: "",
  field: "개발",
  agree: false,
});

  function handleChange(e) {
    const {name, value, type, checked} = e. target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    setMembers((prev) => [...prev, {...form, id: nextId}]);
    setNextId((prev) => prev +1);
  }

  return(
    <div>
    <form onSubmit={handleSubmit}>
      <p>
      필수: {""}
      <input
        name="name"
        placeholder="이름"
        value={form.name}
        onChange={handleChange}
      />
      <input 
        name="phone"
        placeholder="전화"
        value={form.phone}
        onChange={handleChange}
      />
      <input 
        name="email"
        placeholder="이메일"
        value={form.email}
        onChange={handleChange}
      />
      <input 
        name="birth"
        placeholder="생년월일"
        value={form.birth}
        onChange={handleChange}
      />
      <input 
        name="address"
        placeholder="주소"
        value={form.address}
        onChange={handleChange}
      />
      </p>
      <p>
      선택: {""}
      <input 
        name="class"
        placeholder="학과"
        value={form.class}
        onChange={handleChange}
      />
      <input 
        name="memo"
        placeholder="한 줄 소개"
        value={form.memo}
        onChange={handleChange}
      />
      <select 
      name="field"
      value={form.field}
      onChange={handleChange}
      >
        <option>개발</option>
        <option>디자인</option>
        <option>기획</option>
      </select>
      <label>
        <input 
        type="checkbox"
        name="agree"
        checked={form.agree}
        onChange={handleChange}
        />
        소식 받기
      </label>
      <button type="submit" onSubmit={handleSubmit}>등록</button>
      </p>
      </form>
  <UserList members = {members}/>
    </div>
  );
}




function App() {
  console.log("App 그린다");
  return (
    <div>
      <ChatBox />
      <ClickGuard />
      <NameMemo />
      <SearchBox />
      <ProfileForm />
      <hr />

      <ClubForm />

    </div>
  );
}
 
export default App;