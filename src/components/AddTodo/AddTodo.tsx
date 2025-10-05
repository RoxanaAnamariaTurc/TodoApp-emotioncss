/** @jsxImportSource @emotion/react */
import { useState, useCallback, memo } from "react";
import { useTodos } from "../../context/TodoContext";
import * as styles from "./AddTodo.css";

export const AddTodo = memo(function AddTodo() {
  const [text, setText] = useState("");
  const { addTodo } = useTodos();

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (text.trim()) {
        addTodo(text.trim());
        setText("");
      }
    },
    [text, addTodo]
  );

  const handleTextChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setText(e.target.value);
    },
    []
  );

  return (
    <div css={styles.addTodoContainer}>
      <form css={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          css={styles.input}
          placeholder="What needs to be done?"
          value={text}
          onChange={handleTextChange}
        />
        <button type="submit" css={styles.addButton}>
          Add Task
        </button>
      </form>
    </div>
  );
});
