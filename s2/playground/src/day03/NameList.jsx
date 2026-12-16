function NameList({list}) {
  return (
    <ul>
    {list.map ((c) => 
    <li key={c.id}>NAME: {c.ui} ({c.age}세)</li> 
    )}
    </ul>
  );
} 

export default NameList;