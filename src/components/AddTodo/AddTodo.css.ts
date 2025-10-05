/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { colors, spacing, typography } from "../../styles/tokens";

export const addTodoContainer = css`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
`;

export const form = css`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  position: relative;
`;

export const input = css`
  flex: 1;
  padding: ${spacing.md} ${spacing.lg};
  padding-right: 100px;
  background-color: rgba(255, 255, 255, 0.05);
  border: 2px solid ${colors.border};
  border-radius: 50px;
  color: ${colors.text.primary};
  font-size: ${typography.fontSize.md};
  outline: none;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);

  &:focus {
    border-color: ${colors.accent.primary};
    background-color: rgba(255, 255, 255, 0.08);
    box-shadow: 0 0 0 4px rgba(217, 119, 6, 0.15);
  }

  &::placeholder {
    color: ${colors.text.muted};
  }
`;

export const addButton = css`
  position: absolute;
  right: 6px;
  top: 50%;
  transform: translateY(-50%);
  padding: ${spacing.sm} ${spacing.md};
  background-color: ${colors.accent.primary};
  background: linear-gradient(
    135deg,
    ${colors.accent.primary} 0%,
    ${colors.green.accent} 100%
  );
  color: ${colors.text.inverse};
  border: none;
  border-radius: 50px;
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  min-width: 80px;

  &:hover {
    background: linear-gradient(
      135deg,
      ${colors.accent.primaryDark} 0%,
      ${colors.green.dark} 100%
    );
    transform: translateY(-50%) scale(1.02);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }

  &:active {
    transform: translateY(-50%) scale(0.98);
  }
`;
