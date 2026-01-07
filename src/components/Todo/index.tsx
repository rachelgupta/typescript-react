import React from "react";
import TodoItem from "./TodoItem";

interface TodoProps {
  items: { title: string; task: string }[];
}

const Todo: React.FC<TodoProps> = (props) => {
  return (
    <div>
      <ol>
        {props.items.map((item) => (
          <TodoItem title={item.title} task={item.task} />
        ))}
      </ol>
    </div>
  );
};
 
export default Todo;
