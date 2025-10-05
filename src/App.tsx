/** @jsxImportSource @emotion/react */
import { Global } from "@emotion/react";
import { TodoProvider } from "./context/TodoContext";
import { Layout } from "./components/Layout/Layout";
import { AddTodo } from "./components/AddTodo/AddTodo";
import { TodoList } from "./components/TodoList/TodoList";
import { globalStyles } from "./styles/global.css";

function App() {
  return (
    <TodoProvider>
      <Global styles={globalStyles} />
      <Layout todoList={<TodoList />}>
        <AddTodo />
      </Layout>
    </TodoProvider>
  );
}

export default App;
