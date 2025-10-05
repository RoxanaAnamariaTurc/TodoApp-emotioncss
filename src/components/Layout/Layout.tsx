/** @jsxImportSource @emotion/react */
import type { ReactNode } from "react";
import * as styles from "./Layout.css";

interface LayoutProps {
  children: ReactNode;
  todoList: ReactNode;
}

export function Layout({ children, todoList }: LayoutProps) {
  return (
    <div css={styles.container}>
      <div css={styles.topSection}>
        <div css={styles.leftColumn}>
          <div css={styles.header}>
            <h1 css={styles.title}>Todo App</h1>
            <p css={styles.subtitle}>Stay organized and productive</p>
          </div>

          {children}

          <div css={styles.demoSection}>
            <h2 css={styles.demoTitle}>Emotion CSS Showcase</h2>
            <p css={styles.demoDescription}>
              This todo app demonstrates the power of runtime CSS-in-JS with
              Emotion
            </p>
          </div>
        </div>

        <div css={styles.rightColumn}>{todoList}</div>
      </div>

      <div css={styles.footerSection}>
        <p css={styles.footerText}>
          Built with 💜 Emotion CSS • Runtime CSS-in-JS with great performance
        </p>
      </div>
    </div>
  );
}
