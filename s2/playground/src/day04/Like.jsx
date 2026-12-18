import { useState } from "react";

function Like() {
  const [like, setLike] = useState(0);
  const [dislike, setDislike] = useState(0);

  function handleClick() {
    setLike(like +1);
  }
  function handlePlus3(){
    setLike((prev) => prev +1);
    setLike((prev) => prev +1);
    setLike((prev) => prev +1);
  }
  function handleMinus1(){
    if (like > 0) {
    setLike(like -1);
    }}
  function handleDislike(){
    setDislike(dislike +1);
  }
  function handleReset(){
    setLike(0);
    setDislike(0);
  }

  return (
    <>
    <button onClick={handleClick}>좋아요({like})</button>
    <button onClick={handlePlus3}>+3</button>
    <button onClick={handleMinus1}>-1</button>
    <button onClick={handleDislike}>싫어요({dislike})</button>
    <button onClick={handleReset}>초기화</button>
    {like >= 10 && <p>인기 글!</p>}
    </>
  );
}

export default Like;