import React from "react";
import Todo from "./components/Todo";
import Counter from "./components/Counter";

const App: React.FC = () => {
  return (
    <div>
      <Todo items={[{ title: "Eat", task: "Finish" }]} />
      <Todo items={[{ title: "Eat", task: "Finish" }]} />
      <Todo items={[{ title: "Eat", task: "Finish" }]} />
      <Counter />
    </div>
  );
};

export default App;
