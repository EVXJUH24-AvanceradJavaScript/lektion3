function Sum(props) {
  let sum = 0;
  for (let num of props.numbers) {
    sum += num;
  }

  return <span>{sum}</span>;
}

function App() {
  return (
    <>
      <Sum numbers={[1, 6, 45, 200]} />
    </>
  );
}
