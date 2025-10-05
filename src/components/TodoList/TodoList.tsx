/** @jsxImportSource @emotion/react */
import { useState, useMemo, useCallback } from "react";
import { useTodos } from "../../context/TodoContext";
import * as styles from "./TodoList.css";

type FilterType = "all" | "pending" | "completed";
type SortType = "date" | "alphabetical" | "priority";

export function TodoList() {
  const { todos, toggleTodo, deleteTodo } = useTodos();
  const [filter, setFilter] = useState<FilterType>("all");
  const [sort, setSort] = useState<SortType>("date");

  const handleFilterChange = useCallback((newFilter: FilterType) => {
    setFilter(newFilter);
  }, []);

  const handleSortChange = useCallback((newSort: SortType) => {
    setSort(newSort);
  }, []);

  const filteredAndSortedTodos = useMemo(() => {
    let filtered = todos;

    switch (filter) {
      case "pending":
        filtered = todos.filter((todo) => !todo.completed);
        break;
      case "completed":
        filtered = todos.filter((todo) => todo.completed);
        break;
      default:
        filtered = todos;
    }

    switch (sort) {
      case "alphabetical":
        filtered = [...filtered].sort((a, b) => a.text.localeCompare(b.text));
        break;
      case "priority":
        filtered = [...filtered].sort((a, b) => {
          if (a.completed !== b.completed) {
            return a.completed ? 1 : -1;
          }
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        });
        break;
      default:
        filtered = [...filtered].sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
    }

    return filtered;
  }, [todos, filter, sort]);

  const statistics = useMemo(() => {
    const completedCount = todos.filter((todo) => todo.completed).length;
    const pendingCount = todos.length - completedCount;
    return { completedCount, pendingCount };
  }, [todos]);

  const { completedCount, pendingCount } = statistics;

  if (todos.length === 0) {
    return (
      <div css={styles.todoListContainer}>
        <div css={styles.todoListHeader}>
          <h2 css={styles.todoListTitle}>Tasks</h2>
          <span css={styles.todoCount}>0 tasks</span>
        </div>
        <div css={styles.todoList}>
          <div css={styles.emptyState}>
            No tasks yet. Add one to get started! 📝
          </div>
        </div>
      </div>
    );
  }

  return (
    <div css={styles.todoListContainer}>
      <div css={styles.todoListHeader}>
        <h2 css={styles.todoListTitle}>Tasks</h2>
        <div css={styles.todoStats}>
          <span css={styles.statItem}>
            <span css={styles.statNumber}>{pendingCount}</span> pending
          </span>
          <span css={styles.statItem}>
            <span css={styles.statNumber}>{completedCount}</span> completed
          </span>
        </div>
      </div>

      <div css={styles.controls}>
        <div css={styles.filterGroup}>
          <label css={styles.controlLabel}>Filter:</label>
          <div css={styles.buttonGroup}>
            <button
              css={
                filter === "all"
                  ? styles.controlButtonActive
                  : styles.controlButton
              }
              onClick={() => handleFilterChange("all")}
            >
              All ({todos.length})
            </button>
            <button
              css={
                filter === "pending"
                  ? styles.controlButtonActive
                  : styles.controlButton
              }
              onClick={() => handleFilterChange("pending")}
            >
              Pending ({pendingCount})
            </button>
            <button
              css={
                filter === "completed"
                  ? styles.controlButtonActive
                  : styles.controlButton
              }
              onClick={() => handleFilterChange("completed")}
            >
              Done ({completedCount})
            </button>
          </div>
        </div>

        <div css={styles.sortGroup}>
          <label css={styles.controlLabel}>Sort:</label>
          <select
            css={styles.sortSelect}
            value={sort}
            onChange={(e) => handleSortChange(e.target.value as SortType)}
          >
            <option value="date">Latest first</option>
            <option value="alphabetical">A to Z</option>
            <option value="priority">Priority</option>
          </select>
        </div>
      </div>

      <div css={styles.todoList}>
        {filteredAndSortedTodos.map((todo) => (
          <div
            key={todo.id}
            css={[styles.todoCard, todo.completed && styles.todoCardCompleted]}
          >
            <div css={styles.todoCardHeader}>
              <button
                css={todo.completed ? styles.checkboxChecked : styles.checkbox}
                onClick={() => toggleTodo(todo.id)}
                aria-label={
                  todo.completed ? "Mark as incomplete" : "Mark as complete"
                }
              >
                {todo.completed && (
                  <svg
                    width="12"
                    height="9"
                    viewBox="0 0 12 9"
                    fill="currentColor"
                  >
                    <path
                      d="M10.5 0.5L4 7L1.5 4.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                    />
                  </svg>
                )}
              </button>

              <button
                css={styles.deleteButton}
                onClick={() => deleteTodo(todo.id)}
                aria-label="Delete task"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                >
                  <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5ZM11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H2.506a.58.58 0 0 0 0 1.157h.538l.853 11.297A.5.5 0 0 0 4.395 16h7.21a.5.5 0 0 0 .498-.546L13.956 3.66h.538a.58.58 0 0 0 0-1.157H11Z" />
                </svg>
              </button>
            </div>

            <div css={styles.todoCardContent}>
              <span
                css={
                  todo.completed ? styles.todoTextCompleted : styles.todoText
                }
              >
                {todo.text}
              </span>
              <div css={styles.todoMeta}>
                <span css={styles.todoDate}>
                  {new Date(todo.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year:
                      new Date(todo.createdAt).getFullYear() !==
                      new Date().getFullYear()
                        ? "numeric"
                        : undefined,
                  })}
                </span>
                {todo.completed && (
                  <span css={styles.completedBadge}>✓ Done</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
