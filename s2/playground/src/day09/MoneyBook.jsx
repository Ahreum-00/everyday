import { useState, useReducer } from "react";
import { CATEGORIES } from "../App";
import RecordForm from "./RecordForm";

function MoneyBook() {
  const [records, setRecords] =useState([]);
  const [nextId, setNextId] = useState(1);
  const [form, setForm] = useState({
    kind:"지출",
    category:"교통",
    memo:"",
    amount:"",
  });
  const [show, setShow] =useState("전체");
  const [query, setQuery]=useState("");
  const [editForm, setEditForm] = useState({
    id: null, memo: "", amount: ""});
  const [message, setMessage] = useState("")

  function handleFormSubmit(e){
    e.preventDefault();
    if (!form.memo.trim()){ setMessage ("내용을 입력하세요"); return;}

  const numAmount = Number(form.amount);
  if (!(numAmount > 0)) {
    setMessage("금액은 0보다 큰 숫자로 쓰세요");
    return;
  }

    const newItem ={
      id: nextId,
      kind: form.kind,
      category: form.category,
      memo: form.memo,
      amount: Number(form.amount),
    };
    setNextId((prev) => prev + 1);
    setRecords((prev) => [...prev, newItem]);
    setForm((prev)=> ({...prev, memo:"", amount:""}));
    setMessage("");
  }

   const income = records
    .filter((e) => e.kind === "수입")
    .reduce((sum,e) => sum + e.amount, 0);

   const expense = records
    .filter((e) => e.kind === "지출")
    .reduce((sum,e) => sum + e.amount, 0);
   
   const total = income - expense;

   function handleEdit(item){
    setEditForm({ ...item });
   }


   function handleEditChange(e){
    const {name, value} = e.target;
    setEditForm((prev)=> ({...prev, [name]: value}));
   }

   function handleSave(e){
    e.preventDefault();
    if (editForm.id === null) return;
    if (!editForm.memo.trim() || !editForm.amount) return;

    setRecords((prev) =>
      prev.map((p)=>
        p.id === editForm.id? { ...p, ...editForm, amount: Number(editForm.amount)}: p,
      ));
   setEditForm({ id: null, memo: "", amount: ""});
   }

  function handleRemove(id) {
  setRecords((prev) => prev.filter((e) => e.id !== id));

  if (editForm.id === id) {
    setEditForm({ id: null, memo: "", amount: "" });
    }
  }

   function handleCancel() {
    setEditForm({ id: null, memo: "", amount: ""});
    
  }
  return(
    <div>
      <h1>가계부</h1>
        <RecordForm 
            form ={form}
            setForm={setForm}
            onFormSubmit={handleFormSubmit}
        />
          {message && <p>{message}</p>}
      <p>수입 {income}원 · 지출 {expense}원 · 남은 돈 {total}원</p>

        <select
        value={show}
        onChange={(e)=> setShow(e.target.value)}>
          <option value="전체">전체</option>
          <option value="수입">수입</option>
          <option value="지출">지출</option>
        </select>     
        <input 
          value={query}
          onChange={(e)=> setQuery(e.target.value)}
          placeholder="내용 찾기"
        />
        <span>{records.length}건 / 전체 {records.length}건</span> 
          <ul>
              {records.map((e)=>(
                <li key={e.id}>
                  [{e.kind}·{e.category}] {e.memo}{""}
                  {e.kind ==="수입" ? "+":"-"}{e.amount}원
                  <button type="button" onClick={() =>handleEdit(e)}>
                    수정
                  </button>
                  <button type="button" onClick={() =>handleRemove(e.id)}>
                    삭제
                  </button>
                </li>
              ))}
          </ul>

          <h3>기록 수정</h3>
          <form onSubmit={handleSave}>
            <select
              name="kind"
              value={editForm.kind}
              onChange={handleEditChange}>
              <option value="수입">수입</option>
              <option value="지출">지출</option>
            </select>

            <select
              name="category"
              value={editForm.category}
              onChange={handleEditChange}
            >
            {CATEGORIES.map((e) =>(
            <option key={e} value={e}>
              {e}
            </option>
          ))}  
            </select>

            <input 
              name="memo"
              placeholder="내용"
              value={editForm.memo}
              onChange={handleEditChange}
            />
            <input 
              name="amount"
              placeholder="금액"
              value={editForm.amount}
              onChange={handleEditChange}
            />
            <button type="submit" disabled={editForm.id === null}>
              저장
            </button>
            <button type="button" onClick={handleCancel}>
              취소
            </button>
          </form>
    </div>
  );
}

export default MoneyBook;