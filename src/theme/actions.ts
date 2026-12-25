/** Shared with the Foxlight developer site. Use the compact size inside toolbars. */
import { css } from 'styled-components';

const action = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.actionGap};
  max-width: 100%;
  padding: ${({ theme }) => theme.spacing.actionPadding};
  border: 1px solid;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-family: ${({ theme }) => theme.typography.fontFamily.display};
  font-size: 16px;
  font-weight: 680;
  line-height: 1.55;
  letter-spacing: normal;
  text-align: center;
  text-decoration: none;
  cursor: pointer;

  svg {
    flex-shrink: 0;
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.actionFocus};
    outline-offset: ${({ theme }) => theme.spacing.xs};
  }

  @media (prefers-reduced-motion: no-preference) {
    transition: transform 0.18s;
    &:hover:not(:disabled, [aria-disabled='true']):not(:active) {
      transform: translateY(-2px);
    }
  }

  @media (max-width: 760px) {
    padding: ${({ theme }) => theme.spacing.actionMobile};
    font-size: 14px;
  }
`;

export const primaryAction = css`
  ${action}
  background: ${({ theme }) => theme.colors.actionSurface};
  border-color: ${({ theme }) => theme.colors.actionBorder};
  box-shadow: ${({ theme }) => theme.shadows.action};
  &,
  &:visited,
  &:hover {
    color: ${({ theme }) => theme.colors.actionText};
  }
`;

export const secondaryAction = css`
  ${action}
  background: ${({ theme }) => theme.colors.secondarySurface};
  border-color: ${({ theme }) => theme.colors.secondaryBorder};
  &,
  &:visited {
    color: ${({ theme }) => theme.colors.text1};
  }
  &:hover:not(:disabled, [aria-disabled='true']) {
    color: ${({ theme }) => theme.colors.secondaryHover};
  }
`;

export const compactAction = css`
  padding: ${({ theme }) => theme.spacing.actionCompact};
  font-size: 14px;
  line-height: 1.5;
  gap: ${({ theme }) => theme.spacing.sm};
`;
