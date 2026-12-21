import { useState, useEffect} from "react";

function ReCall() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [seconds, setSeconds] = useState(0);

//새로고침해도 읽음이 남도록 localStorage에서 꺼냄
  const [readIds, setReadIds] = useState(
    ()=> JSON.parse(localStorage.getItem("readIds") ?? "[]"),
  );

  //readIds가 바뀔 때마다 localStorage에 자동 저장
  useEffect (()=> {
    localStorage.setItem("readIds", JSON.stringify(readIds));
  },[readIds]);

  //json 불러오기
  useEffect(()=> {
    async function call() {
      try{
         setError("");
        const response = await fetch("data/notices.json");
        if(!response.ok) {
          throw new Error(`상태 코드 ${response.status}`);
        }
        const data = await response.json();
        setNotices(data);
        setReloadKey(0);
        setSeconds(0);
        setReadIds("");
      } catch (err) {
        setError(`불러오지 못했습니다 (${err.message})`);
      } finally {
        setLoading(false);
      }
    }
    call();
  }, [reloadKey]);

  useEffect(()=>{
    const id = setInterval(()=> {
      setSeconds((prev)=> (prev +1));
    },1000);
    return() => clearInterval(id);
  }, []);

  //공지를 누르면 읽음 목록(readIds)에 추가
  function handleRead(id) {
    if (readIds.includes(id)) {
      return;
    }
    setReadIds([...readIds, id]);
  }
  // 안읽은 공지 계산
  const unreadCount = notices.length - readIds.length;


    if (loading) return <p>불러오는 중...</p>;
    if (error) return <p> {error}</p>;

  return(
    <div>
      <button onClick={() =>{
        setLoading(true);
        setReloadKey((prev) => prev +1)}}>
        다시 불러오기
      </button>
      <span>불러온지 {seconds}초</span>
      <p>안 읽은 공지 {unreadCount}개</p>

      <ul>
        {notices.map((n)=> {
          const isRead = readIds.includes(n.id);
          return(
          <li key={n.id} onClick={() =>handleRead(n.id)}>
            [{n.date}] {n.title} {isRead && "(읽음)"}
          </li>
          );
        }
          )}
      </ul>
    </div>
  );
}

export default ReCall;