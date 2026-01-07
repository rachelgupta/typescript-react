import React from "react";
import Todo from "./components/Todo";

const App: React.FC = () => {
  return (
    <div>
      <Todo items={[{ title: "Eat", task: "Finish" }]} />
      <Todo items={[{ title: "Eat", task: "Finish" }]} />
      <Todo items={[{ title: "Eat", task: "Finish" }]} />
    </div>
  );
};

export default App;
