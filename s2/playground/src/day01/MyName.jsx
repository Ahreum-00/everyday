import { myGoal } from "./data.js";

const myName = "홍길동";

function MyName() {
    return(
        <div>
            <h2>내 이름은 {myName}입니다</h2>
            <Badge />
            <Badge />
            <p>이름 글자 수: {myName.length}</p>
            <p>목표: {myGoal}</p>
        </div>
    );
}

function Badge() {
    return <span>[React 1일차]</span>;
}

export default MyName;