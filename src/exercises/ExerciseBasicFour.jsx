export function ExerciseBasicFour() {
  const random = Math.random();

  let content;
  if (random < 0.5) {
    content = <p>I like cats</p>;
  } else if (random > 0.5) {
    content = <p>I like dogs</p>;
  } else {
    content = <p>I like cats and dogs</p>;
  }

  let ternary =
    random < 0.5 ? (
      <p>I like cats</p>
    ) : random > 0.5 ? (
      <p>I like dogs</p>
    ) : (
      <p>I like cats and dogs</p>
    );

  return (
    <div>
      {content} {ternary}
    </div>
  );
}
