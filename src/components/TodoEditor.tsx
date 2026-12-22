import { useRef, useState, type ChangeEvent, type KeyboardEvent } from 'react';
import './TodoEditor.css';
import { useTodoStore } from '../contexts/todo/TodoContext'
const TodoEditor = () => {
    const {createTodo}=useTodoStore()
    const [content, setContent] = useState('')
    const inputRef = useRef<HTMLInputElement>(null)
    const onchangeContent = (e: ChangeEvent<HTMLInputElement>) => {
        setContent(e.target.value)
    }

    const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.keyCode === 13) {
            onSubmit()
        }
    }
    const onSubmit = () => {
        if (content === '') {
            inputRef.current?.focus()
            return
        }
        createTodo(content)
        setContent('')
    }
    return (
        <div className="Editor">
            <input type="text"
                ref={inputRef}
                value={content}
                onKeyDown={onKeyDown}
                onChange={onchangeContent}
                placeholder="읽을 책 제목..." />
            <button onClick={onSubmit}>담기</button>
        </div>
    );
};

export default TodoEditor;
