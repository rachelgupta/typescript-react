import React from 'react';

import './style.css';

interface TodoItemProps{
    title:string;
    task:string;
}

const TodoItem: React.FC<TodoItemProps>= (props) => {
    return <li>{props.title}:{props.task}</li>;
}

export default TodoItem;    