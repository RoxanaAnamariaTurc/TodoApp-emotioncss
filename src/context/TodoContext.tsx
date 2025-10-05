/** @jsxImportSource @emotion/react */
import { createContext, useContext, useReducer } from "react";
import type { ReactNode } from "react";
import type { Todo } from "../types";

interface TodoState {
  todos: Todo[];
}

type TodoAction =
  | { type: "ADD_TODO"; payload: { text: string } }
  | { type: "TOGGLE_TODO"; payload: { id: string } }
  | { type: "DELETE_TODO"; payload: { id: string } };

interface TodoContextValue extends TodoState {
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
}

const TodoContext = createContext<TodoContextValue | null>(null);

function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case "ADD_TODO":
      const newTodo: Todo = {
        id: Date.now().toString(),
        text: action.payload.text,
        completed: false,
        createdAt: new Date(),
      };
      return {
        ...state,
        todos: [...state.todos, newTodo],
      };

    case "TOGGLE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, completed: !todo.completed }
            : todo
        ),
      };

    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload.id),
      };

    default:
      return state;
  }
}

interface TodoProviderProps {
  children: ReactNode;
}

export function TodoProvider({ children }: TodoProviderProps) {
  const [state, dispatch] = useReducer(todoReducer, {
    todos: [
      {
        id: "1",
        text: "Build amazing UIs with Emotion CSS",
        completed: false,
        createdAt: new Date(),
      },
      {
        id: "2",
        text: "Enjoy runtime CSS-in-JS with Emotion",
        completed: true,
        createdAt: new Date(),
      },
      {
        id: "3",
        text: "Ship performant CSS-in-JS to production",
        completed: false,
        createdAt: new Date(),
      },
    ],
  });

  const addTodo = (text: string) => {
    dispatch({ type: "ADD_TODO", payload: { text } });
  };

  const toggleTodo = (id: string) => {
    dispatch({ type: "TOGGLE_TODO", payload: { id } });
  };

  const deleteTodo = (id: string) => {
    dispatch({ type: "DELETE_TODO", payload: { id } });
  };

  return (
    <TodoContext.Provider value={{ ...state, addTodo, toggleTodo, deleteTodo }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodos must be used within a TodoProvider");
  }
  return context;
}
