import { useState, type ChangeEvent } from "react";
import "./TodoList.css";
import TodoItem from "./TodoItem";
import { useTodoStore } from '../contexts/todo/TodoContext'

const TodoList = () => {
  const {todos}=useTodoStore()
  const [search, setSearch] = useState("")

  const onChangeSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
  }

  const getFilteredData = () => {
    if (search === "") {
      return todos
    }
    return todos.filter((todo) =>
      todo.content.toLowerCase().includes(search.toLowerCase())
    )
  }

  const filteredTodos = getFilteredData()

  return (
    <div className="TodoList">
      <h4>	읽을 책 목록 📖</h4>
      <input
        value={search}
        onChange={onChangeSearch}
        placeholder="책 제목으로 검색" />
      <div className="todos-wrapper">
        {filteredTodos.map((todo)=>{
            return <TodoItem key={todo.id} {...todo} />
        })}
      </div>
    </div>
  );
};

export default TodoList;
