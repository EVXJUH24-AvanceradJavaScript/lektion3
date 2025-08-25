function Sum({ numbers }) {
  let sum = 0;
  for (let num of numbers) {
    sum += num;
  }

  return <span>{sum}</span>;
}

function App() {
  return (
    <>
      <Sum numbers={[1, 2, 3, 4]} />
    </>
  );
}
