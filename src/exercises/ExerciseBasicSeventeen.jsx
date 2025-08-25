import { useState } from "react";

export function ExerciseBasicSeventeen() {
  const [text, setText] = useState("hej");

  const onChangeText = (event) => {
    setText(event.target.value);
  };

  return (
    <>
      <span>{text}</span>
      <br />
      <input value={text} onChange={onChangeText} />
      <br />
      <button onClick={() => setText("")}>Clear</button>
    </>
  );
}
