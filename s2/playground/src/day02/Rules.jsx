export function Rules() {
  return (
    <>
      <h2>JSX 규칙</h2>
      <p className="note">class 대신 className</p>
      <label htmlFor="nick">별명 </label>
      <input id="nick" placeholder="닫는 태그는 />" />
      <br />
      {/* JSX 안의 주석은 이렇게 */}
    </>
  );
}
 