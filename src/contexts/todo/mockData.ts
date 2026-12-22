import type { Todo } from "../../type"
export const mockData: Todo[] = [
    {
        id: 0,
        isDone: false,
        content: "데미안",
        date: new Date().getTime()
    },
    {
        id: 1,
        isDone: false,
        content: "어린 왕자",
        date: new Date().getTime()
    },
    {
        id: 2,
        isDone: false,
        content: "불편한 편의점",
        date: new Date().getTime()
    }
]
