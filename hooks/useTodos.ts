import { useReducer } from 'react'
import type { Task } from '../utils/Todo'


type Action =
  | { type: 'ADD'; task: Task }     // add a new task
  | { type: 'TOGGLE'; id: number }  // flip done/undone
  | { type: 'REMOVE'; id: number }  // remove a task


function todoReducer(state: Task[], action: Action): Task[] {
  switch (action.type) {
    case 'ADD':
      // New task goes to the top of the list
      return [action.task, ...state]
    case 'TOGGLE':
      
      return state.map((t) =>
        t.id === action.id ? { ...t, completed: !t.completed } : t
      )
    case 'REMOVE':
      
      return state.filter((t) => t.id !== action.id)
    default:
      return state
  }
}


export default function useTodos() {
  
  const [tasks, dispatch] = useReducer(todoReducer, [])

  const addTodo = (text: string) => {
   
    const task: Task = { id: Date.now(), text, completed: false }
    dispatch({ type: 'ADD', task })
  }

  const toggleTodo = (id: number) => dispatch({ type: 'TOGGLE', id })

  const removeTodo = (id: number) => dispatch({ type: 'REMOVE', id })

  return { tasks, addTodo, toggleTodo, removeTodo }
}