import type { Dispatch,RefObject } from "react";
import type { TodoUpdate } from "../../type";
import { ACTIONS, type TodoAction} from "./actions";


export const createTodoActions = (dispatch: Dispatch<TodoAction>, idRef: RefObject<number>) => {
    return {
        createTodo: (content: string) => {
            const text = (content ?? "").trim()

            if (!text) return;
            const todo = {
                id: idRef.current,
                isDone: false,
                content: text,
                date: new Date().getTime()
            }
            dispatch({type:ACTIONS.CREATE,todo})
            idRef.current += 1
        },
        toggleTodo:(id: number)=>dispatch({type:ACTIONS.TOGGLE,id}),
        updateTodo:(targetId: number, updates: TodoUpdate)=>{
            dispatch({
                type:ACTIONS.UPDATE,
                targetId,
                updates
            })
        },
        deleteTodo:(id: number)=>dispatch({type:ACTIONS.DELETE,id})
    }
}

export type TodoActions = ReturnType<typeof createTodoActions>
