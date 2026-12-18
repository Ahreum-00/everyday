import { useState } from "react";
import { TODO } from "../App";

function Todolist() {
  const [list, setList] = useState([]);
  const [nextId, setNextid] = useState(1);
  const [doneIds, setDoneids] = useState([]);


  // 추가: 같은 이름이 있으면 return, 없으면 { id, text } 넣고 nextId + 1
  function handleAdd(today) {
    if (list.find((item) => item.text === today)) return;
    setList([...list, {id: nextId, text: today}]);
    setNextid(nextId +1);
  }

  // 완료:doneIds에 그 id가 있으면 filter로 빼고, 없으면 새 배열로 넣는다. 
  // 줄에는 includes로 (완료)와 버튼 글자(완료 · 취소)
  function handleToggle(id) {
    if(doneIds.includes(id)){
      setDoneids(doneIds.filter((doneIds) => doneIds !== id));
    } else {
      setDoneids([...doneIds, id]);
    }
  }

  // 삭제: odos와 doneIds 둘 다에서 뺀다.
  function handleRemove(id) {
    setList(list.filter((item) => item.id !==id));
    setDoneids(doneIds.filter((doneIds) => doneIds !== id));
  }

  return(
    <div>
    {TODO.map ((t) => (
      <button key={t} onClick={()=> handleAdd(t)}>
        {t}추가
      </button>
    ))}
        <p>남은 일: {list.length-doneIds.length} / 전체 {list.length}개</p>
      <ul>
      {list.map ((item) => {
        const isEnd = doneIds.includes(item.id);
        const endText = isEnd ?"(완료)" : "";
        const buttonText = isEnd ? "취소" : "완료";

        return(
        <li key={item.id}>
          {item.text}{" "}{endText}
          <button onClick={()=>handleToggle(item.id)}>{buttonText}</button>
          <button onClick={()=> handleRemove(item.id)}>삭제</button>
        </li>
        );  
    })}
      </ul>
    </div>
  );
}


export default Todolist;

