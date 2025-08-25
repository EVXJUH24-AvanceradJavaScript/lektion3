export function ExerciseBasicEleven({ numbers }) {
  const sorted = [...numbers].sort((a, b) => a - b);

  return (
    <ol>
      {sorted.map((num) => (
        <li key={num}>{num}</li>
      ))}
    </ol>
  );
}
