import { useState } from "react";
import { users } from "../App";
import UserList from "./UserList";
import UserDetail from "./UserDetail";

function Members() {
    const [selected, setSelectedId] = useState(null);

    function handleSelect(user){
       setSelectedId(user);
    }

  return (
    <div>
      <h2>회원 목록</h2>
      <UserList 
      users={users}
      selectedId={selected?.id}
      onSelect={handleSelect}
      />
      <h2>회원 상세</h2>
      <UserDetail user={selected} />
    </div>
  );
}

export default Members;