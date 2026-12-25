import { createGlobalStyle } from 'styled-components';

/* Vite rebases URLs in index.html at build time but cannot see into runtime
   CSS-in-JS strings, so the sky asset must build its own base-aware URL for
   subpath deploys (DEPLOY_BASE other than /). BASE_URL always ends with /. */
const starrySkyUrl = `${import.meta.env.BASE_URL}starry_bg.webp`;

/**
 * Global reset + canvas, ported 1:1 from foxlight.ai (FoxlightWeb
 * AppThemeProvider) so a visitor moving between foxlight.ai and
 * benchmarks.foxlight.ai never perceives a host change: the same fixed
 * starry-sky image, the same top/bottom gradient veil, and the same
 * text-shadow treatment that lets type sit on the sky.
 */
export const GlobalStyle = createGlobalStyle`
  @font-face {
    font-family: "DM Sans";
    font-weight: 100 900;
    font-display: swap;
    src: url('${import.meta.env.BASE_URL}fonts/dm-sans.woff2') format("woff2");
  }
  @font-face {
    font-family: "Inter";
    font-weight: 100 900;
    font-display: swap;
    src: url('${import.meta.env.BASE_URL}fonts/inter.woff2') format("woff2");
  }
  @font-face {
    font-family: "Geist Mono";
    font-weight: 100 900;
    font-display: swap;
    src: url('${import.meta.env.BASE_URL}fonts/geist-mono.woff2') format("woff2");
  }

  *, *::before, *::after { box-sizing: border-box; }

  html, body, #root { height: 100%; }

  html { color-scheme: dark; }

  body {
    margin: 0;
    min-height: 100vh;
    font-family: ${({ theme }) => theme.typography.fontFamily.body};
    font-size: ${({ theme }) => theme.typography.fontSize.md};
    line-height: ${({ theme }) => theme.typography.lineHeight.normal};
    color: ${({ theme }) => theme.colors.text2};
    background-color: ${({ theme }) => theme.colors.night};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
  }

  /*
   * Starry background image as a fixed pseudo-element, identical to
   * foxlight.ai. Works on all devices including mobile browsers that don't
   * support background-attachment: fixed; the image stays stationary while
   * content scrolls over it.
   */
  body::after {
    content: '';
    position: fixed;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background-image: ${({ theme }) => theme.colors.skyOverlay}, url('${starrySkyUrl}');
    background-size: cover;
    background-position: center 75%;
    background-repeat: no-repeat;
  }

  /*
   * Full-viewport veil: fixed gradient darkening the top and bottom edges of
   * the sky while leaving the middle clear. Sits under all content
   * (z-index: 0); page content renders above it via #root's stacking context.
   */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    background: linear-gradient(
      to bottom,
      rgba(4, 6, 16, 0.70) 0%,
      rgba(4, 6, 16, 0) 30%,
      rgba(4, 6, 16, 0) 70%,
      rgba(4, 6, 16, 0.70) 100%
    );
  }

  /* Lift the app above the veil (body::before is z-index 0). */
  #root {
    position: relative;
    z-index: 1;
  }

  h1, h2, h3, h4 {
    font-family: ${({ theme }) => theme.typography.fontFamily.display};
    color: ${({ theme }) => theme.colors.text1};
    font-weight: 730;
    letter-spacing: -0.047em;
    overflow-wrap: anywhere;
    margin: 0;
    line-height: ${({ theme }) => theme.typography.lineHeight.section};
    text-shadow: 0 2px 24px rgba(4, 6, 16, 0.9);
  }

  p {
    text-shadow: 0 1px 16px rgba(4, 6, 16, 0.85);
  }

  a { color: inherit; text-decoration: none; }

  button, select, input { font-family: inherit; }
  :focus-visible { outline: 3px solid ${({ theme }) => theme.colors.actionFocus}; outline-offset: 3px; }
  body:has(dialog[open]) { overflow: hidden; }

  code, pre, kbd {
    font-family: ${({ theme }) => theme.typography.fontFamily.mono};
  }

  ::selection { background: ${({ theme }) => theme.colors.amberWash}; color: ${({ theme }) => theme.colors.moon}; }

  ::-webkit-scrollbar { width: 10px; height: 10px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.border2};
    border-radius: ${({ theme }) => theme.radii.pill};
  }
  ::-webkit-scrollbar-thumb:hover { background: ${({ theme }) => theme.colors.borderMoon}; }
`;
