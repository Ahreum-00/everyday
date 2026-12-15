const todos = [];

function TodoList() {
  return ( todos.length === 0 ?
   <p>할 일이 없습니다</p>
    :
   <ul>{todos.map((t) => <li key ={t}>{t}</li>)}</ul>
  );
}

export default TodoList;