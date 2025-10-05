/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { colors, spacing, typography } from "../../styles/tokens";

export const container = css`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: ${colors.background};
  padding: ${spacing.xl};
  gap: ${spacing.xl};
`;

export const topSection = css`
  display: flex;
  gap: ${spacing.xl};
  align-items: flex-start;
  flex: 1;
`;

export const leftColumn = css`
  flex: 2;
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
`;

export const weatherWidget = css`
  background-color: ${colors.surfaceCard};
  background: linear-gradient(
    135deg,
    ${colors.surfaceCard} 0%,
    ${colors.green.darker} 100%
  );
  border-radius: 20px;
  border: 1px solid ${colors.border};
  padding: ${spacing.lg};
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
`;

export const demoSection = css`
  background-color: ${colors.surfaceCard};
  background: linear-gradient(
    135deg,
    ${colors.surfaceCard} 0%,
    ${colors.green.darker} 100%
  );
  border-radius: 20px;
  border: 1px solid ${colors.border};
  padding: ${spacing.lg};
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
  text-align: center;
`;

export const demoTitle = css`
  font-size: ${typography.fontSize.lg};
  font-weight: bold;
  color: ${colors.text.primary};
  margin: 0;
  margin-bottom: ${spacing.sm};
`;

export const demoDescription = css`
  font-size: ${typography.fontSize.sm};
  color: ${colors.text.muted};
  margin: 0;
  opacity: 0.8;
`;

export const rightColumn = css`
  flex: 3;
  display: flex;
  flex-direction: column;
  margin-left: ${spacing.xl};
`;

export const footerSection = css`
  width: 100%;
  margin-top: ${spacing.xl};
  text-align: center;
  padding: ${spacing.lg};
  background-color: ${colors.surfaceCard};
  border-radius: 12px;
  border: 1px solid ${colors.border};
`;

export const footerText = css`
  font-size: ${typography.fontSize.sm};
  color: ${colors.text.secondary};
  margin: 0;
  opacity: 0.7;
`;

export const header = css`
  margin-bottom: ${spacing.xl};
`;

export const title = css`
  font-size: ${typography.fontSize.xxl};
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.text.primary};
  margin-bottom: ${spacing.sm};
  background: linear-gradient(
    135deg,
    ${colors.text.primary} 0%,
    ${colors.accent.primary} 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

export const subtitle = css`
  font-size: ${typography.fontSize.md};
  color: ${colors.text.secondary};
`;
export const widgetsContainer = css`
  display: flex;
  gap: ${spacing.lg};
  margin-top: ${spacing.lg};
`;

export const widgetCard = css`
  flex: 1;
  background-color: ${colors.surfaceCard};
  background: linear-gradient(
    135deg,
    ${colors.surfaceCard} 0%,
    ${colors.green.darker} 100%
  );
  border-radius: 20px;
  border: 1px solid ${colors.border};
  padding: ${spacing.lg};
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
`;
