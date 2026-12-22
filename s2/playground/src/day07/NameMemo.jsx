import { useState, useEffect, useRef } from "react";

function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved ===null? initial : JSON.parse(saved);
  });

  useEffect(() =>{
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
 
  return [value, setValue];
  }

function NameMemo() {
  const [name, setName] = useLocalStorage("name", "");
  const [memo, setMemo] = useLocalStorage("memo2", "");

  return(
    <div>
       <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="이름"
      />
      <input
        value={memo}
        onChange={(e) => setMemo(e.target.value)}
        placeholder="메모"
      />
      <p>
        {name}: {memo}
      </p>
    </div>
  )
}

export default NameMemo;
