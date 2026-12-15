function HighScores() {
  const scores = [95, 72, 88, 60];
  return(
    <ul>
      {scores
      .filter((s)=> s >= 80)
      .map((s) => <li key={s}>{s}점</li>)}
    </ul>
  );
}

export default HighScores;