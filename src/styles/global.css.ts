import { css } from "@emotion/react";
import { colors, typography } from "./tokens";

export const globalStyles = css`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    height: 100%;
    overflow-x: hidden;
    overflow-y: auto;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      sans-serif;
    font-size: ${typography.fontSize.md};
    line-height: ${typography.lineHeight.normal};
    color: ${colors.text.primary};
    background-color: ${colors.background};
  }

  button {
    cursor: pointer;
    border: none;
    background: transparent;
    font-family: inherit;
  }

  input {
    font-family: inherit;
    font-size: inherit;
  }

  #root {
    width: 100vw;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
`;
