/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import {
  colors,
  spacing,
  typography,
  borderRadius,
  mq,
} from "../../styles/tokens";

export const container = css`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};

  ${mq.tablet} {
    gap: ${spacing.md};
  }
`;

export const todoListContainer = container;

export const todoListHeader = css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${spacing.lg};
`;

export const todoListTitle = css`
  font-size: ${typography.fontSize.xl};
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.text.primary};
`;

export const todoCount = css`
  font-size: ${typography.fontSize.sm};
  color: ${colors.text.muted};
  background-color: ${colors.surfaceAlt};
  padding: ${spacing.xs} ${spacing.sm};
  border-radius: 12px;
`;

export const todoList = css`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  flex: 1;
  overflow-y: auto;
  background-color: ${colors.surfaceCard};
  border-radius: 16px;
  border: 1px solid ${colors.border};
  padding: ${spacing.lg};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
`;

export const todoItem = css`
  display: flex;
  align-items: center;
  gap: ${spacing.md};
  padding: ${spacing.md};
  background-color: ${colors.surface};
  border-radius: ${borderRadius.md};
  border: 1px solid ${colors.border};
  transition: all 0.2s ease;

  &:hover {
    border-color: ${colors.borderLight};
    transform: translateY(-1px);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
`;

export const todoItemVariant = (
  variant: "default" | "completed" | "priority"
) => css`
  ${variant === "default" &&
  css`
    background-color: ${colors.surface};
    border-color: ${colors.border};
  `}

  ${variant === "completed" &&
  css`
    background-color: ${colors.green.darker};
    border-color: ${colors.green.accent};
    opacity: 0.7;
  `}
  
  ${variant === "priority" &&
  css`
    background-color: ${colors.surfaceAlt};
    border-color: ${colors.accent.primary};
    border-left-width: 4px;
    border-left-color: ${colors.accent.primary};
  `}
`;

export const checkbox = css`
  width: 20px;
  height: 20px;
  border-radius: 6px;
  border: 2px solid ${colors.border};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;

  &:hover {
    border-color: ${colors.accent.primary};
  }
`;

export const checkboxChecked = css`
  ${checkbox};
  background-color: ${colors.accent.primary};
  border-color: ${colors.accent.primary};
  color: ${colors.text.inverse};
`;

export const todoText = css`
  flex: 1;
  font-size: ${typography.fontSize.md};
  color: ${colors.text.primary};
  line-height: ${typography.lineHeight.normal};
`;

export const todoTextCompleted = css`
  ${todoText};
  text-decoration: line-through;
  color: ${colors.text.muted};
`;

export const deleteButton = css`
  background: transparent;
  border: none;
  color: ${colors.text.muted};
  cursor: pointer;
  padding: ${spacing.xs};
  border-radius: 6px;
  opacity: 0.6;
  transition: all 0.2s ease;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: ${colors.autumn.red};
    background-color: ${colors.surfaceAlt};
    opacity: 1;
  }
`;

export const emptyState = css`
  text-align: center;
  padding: ${spacing.xxl};
  color: ${colors.text.muted};
  font-size: ${typography.fontSize.md};
  font-style: italic;
`;

export const todoStats = css`
  display: flex;
  gap: ${spacing.md};
`;

export const statItem = css`
  display: flex;
  align-items: center;
  gap: ${spacing.xs};
  font-size: ${typography.fontSize.sm};
  color: ${colors.text.muted};
`;

export const statNumber = css`
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.accent.primary};
`;

export const controls = css`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  padding: ${spacing.lg};
  background-color: ${colors.surfaceCard};
  border-radius: 16px;
  border: 1px solid ${colors.border};
  margin-bottom: ${spacing.md};
`;

export const filterGroup = css`
  display: flex;
  align-items: center;
  gap: ${spacing.md};
  flex-wrap: wrap;
`;

export const sortGroup = css`
  display: flex;
  align-items: center;
  gap: ${spacing.md};
`;

export const controlLabel = css`
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.medium};
  color: ${colors.text.primary};
  min-width: 60px;
`;

export const buttonGroup = css`
  display: flex;
  gap: ${spacing.xs};
  flex-wrap: wrap;
`;

export const controlButton = css`
  padding: ${spacing.xs} ${spacing.sm};
  background-color: transparent;
  border: 1px solid ${colors.border};
  border-radius: 8px;
  font-size: ${typography.fontSize.sm};
  color: ${colors.text.secondary};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: ${colors.surfaceAlt};
    border-color: ${colors.borderLight};
  }
`;

export const controlButtonActive = css`
  ${controlButton};
  background-color: ${colors.accent.primary};
  border-color: ${colors.accent.primary};
  color: ${colors.text.inverse};

  &:hover {
    background-color: ${colors.accent.primaryDark};
    border-color: ${colors.accent.primaryDark};
  }
`;

export const sortSelect = css`
  padding: ${spacing.xs} ${spacing.sm};
  background-color: ${colors.surface};
  border: 1px solid ${colors.border};
  border-radius: 8px;
  font-size: ${typography.fontSize.sm};
  color: ${colors.text.primary};
  cursor: pointer;
  min-width: 120px;

  &:focus {
    outline: none;
    border-color: ${colors.accent.primary};
    box-shadow: 0 0 0 3px rgba(217, 119, 6, 0.1);
  }
`;

export const todoCard = css`
  background-color: ${colors.surfaceCard};
  background: linear-gradient(
    135deg,
    ${colors.surfaceCard} 0%,
    ${colors.green.darker} 100%
  );
  border-radius: 16px;
  border: 1px solid ${colors.border};
  padding: ${spacing.lg};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
    border-color: ${colors.borderLight};
  }
`;

export const todoCardCompleted = css`
  opacity: 0.7;
  transform: scale(0.98);

  &:hover {
    transform: translateY(-1px) scale(0.98);
  }
`;

export const todoCardHeader = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${spacing.sm};
`;

export const todoCardContent = css`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
`;

export const todoMeta = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: ${typography.fontSize.xs};
  color: ${colors.text.muted};
`;

export const todoDate = css`
  color: ${colors.text.muted};
  font-size: ${typography.fontSize.xs};
`;

export const completedBadge = css`
  background-color: ${colors.accent.success};
  color: ${colors.text.inverse};
  padding: 2px 6px;
  border-radius: 10px;
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.medium};
`;
