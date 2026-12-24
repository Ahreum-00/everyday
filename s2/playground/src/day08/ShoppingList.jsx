import { useState, useReducer } from "react";
import ShoppingItem from "./ShoppingItem";

function ShoppingList(){
  const [items, setItems] = useState([]);
  const [nextId, setNextId] = useState(1);
  const [name, setName] = useState("");
  const [editForm, setEditForm] = useState({
    id: null, name: "",});
  
  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;

    const newItem ={
      id: nextId,
      name: name.trim(),
      count: 1,
      bought: false,
    };
    setItems((prev) => [...prev, newItem]);
    setNextId((prev) => prev + 1);
    setName("");
  }

  function handleToggle(id) {
    setItems((prev) =>
    prev.map((p) =>
      p.id === id ? {...p, bought: !p.bought } : p
    ));
  }
  
  function handleCount(id, total) {
    setItems((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, count: Math.max(1, p.count + total) } : p
      )
    );
  }

  function handleSave(e){
    e.preventDefault();
    if (!editForm.name.trim()) return;
    setItems((prev) =>
      prev.map((p) =>
      p.id === editForm.id? {...p, ...editForm}: p
  ),);
   handleCancel();
  }

  function handleEdit(plan){
    setEditForm({
      id: plan.id,
      name: plan.name,
    });
  }

  function handleEditChange(e) {
    const { name, value } = e. target;
    setEditForm((prev) => ({...prev, [name]: value}));
  }

   function handleCancel() {
    setEditForm({ id: null,  name: ""  });
  }

  function handleRemove(id) {
    setItems(items.filter((e)=> e.id !== id));

  }

  return(
    <div>
       <ShoppingItem
        name={name}
        setName={setName}
        handleSubmit={handleSubmit}
      />
      <p>남는 것 {items.filter((it) => !it.bought).length}개 / 전체 {items.length}개</p>
      
      <ul>
        {items.map((it)=>(
          <li key={it.id}>
          <input 
            type="checkbox"
            checked={it.bought}
            onChange={() => handleToggle(it.id)}
          />
            {it.name} X {it.count} {it.bought && "(샀음)"}{" "}
            <button 
              type="button"
              onClick={()=> handleCount(it.id ,-1)}
            >
              -
            </button>
            <button
              type="button"
              onClick={() => handleCount(it.id ,1)}
            >
              +
            </button>
            <button onClick={()=> handleEdit(it)}>수정</button>
            <button onClick={()=> handleRemove(it.id)}>삭제</button>
          </li>
        )
        )}

      </ul>
      <h3>이름 수정</h3>
      <form onSubmit={handleSave}>
        <input 
        name="name"
        placeholder="고칠 이름"
        value={editForm.name}
        onChange={handleEditChange}
        />
        <button type="submit" disabled={editForm.id === null}>저장</button>
        <button type="button" onClick={handleCancel}>취소</button>
      </form>

    </div>
  );
}

export default ShoppingList;