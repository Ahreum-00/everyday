import { useState } from "react";
import NameInput from "./day05/NameInput.jsx";
import Options from "./day05/Options.jsx";
import SignupForm from "./day05/SignupForm.jsx";

 // 목록: 상태(State) posts(처음 빈 배열)와 nextId(처음 1).
 //등록하면 { ...form, id: nextId }를 끝에 넣은 새 배열, nextId는 1 올린다.

function UserList() {
  const [form, setForm] = useState({ name: "", text: "", open: true })
  const [posts, setPosts] = useState([]);
  const [nextId, setNextId] = useState(1);
  const [message, setMessage] = useState("");


  //빈 칸이면: 안내 상태(State) message에 이름과 내용을 쓰세요를 넣고 return. 통과하면 ""로.
  function handleSubmit(e) {
    e.preventDefault();

    
  if (form.name === "" || form.text === ""){
    setMessage("이름과 내용을 쓰세요");
    return;
  }
    setMessage("");
    setPosts((prev) => [...prev, {...form, id: nextId}])
    setNextId((prev) => prev +1);

  }

  function handleRemove(id) {
    setPosts(posts.filter((prev) => prev.id !== id));
  }
  

  return(
    <div>
    <form onSubmit={handleSubmit}>
    <input 
    placeholder="이름"
    value={form.name}
    onChange={(e) => setForm({ ...form, name: e.target.value})}
    />
    <input 
    placeholder="내용"
    value={form.text}
    onChange={(e) => setForm({ ...form, text: e.target.value})}
    />
    <label>
    <input 
    type="checkbox"
    checked={form.open}
    onChange={(e) => setForm({...form, open: e.target.checked})}
    />
    공개
    </label>
    <button type="submit" disabled={form.text.length > 20}>등록</button>
    </form>

    {message && <p>{message}</p>}
    <p>{form.text.length}/20자</p>

    <ul>
      {posts.map ((post) => (
        <li key={post.id}>
          {post.name} {post.text} ({post.open? "공개":"비공개"})
          <button onClick={()=> handleRemove(post.id)}>삭제</button>
        </li>
      ))}
    </ul>
    </div>
  )
}

function App() {

    console.log("App 그린다");
  return(
    <div>
      <NameInput />
      <Options />
      <SignupForm />
      <hr />
      <UserList />
    </div>
  );
}

export default App;