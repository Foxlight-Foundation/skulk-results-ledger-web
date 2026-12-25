import styled from 'styled-components';

import { useWindow } from '../data/useWindow';
import { WINDOW_OPTIONS } from '../data/window';
import type { TimeWindow } from '../data/window';

const Group = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: center;
`;

const Eyebrow = styled.span`
  font-family: ${({ theme }) => theme.typography.fontFamily.mono};
  font-size: ${({ theme }) => theme.typography.fontSize.eyebrow};
  letter-spacing: 0.3px;
  /* text2 rather than the dim text3: this is an interactive control, and text3
   * washed out against the starfield on the deployed site. */
  color: ${({ theme }) => theme.colors.text2};
`;

const Segments = styled.div`
  display: inline-flex;
  background: ${({ theme }) => theme.colors.secondarySurface};
  border: 1px solid ${({ theme }) => theme.colors.secondaryBorder};
  border-radius: ${({ theme }) => theme.radii.pill};
  padding: 3px;
`;

const Segment = styled.button<{ $active: boolean }>`
  cursor: pointer;
  border: 1px solid ${({ $active, theme }) => $active ? theme.colors.actionBorder : 'transparent'};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ $active, theme }) => $active ? theme.colors.actionSurface : 'transparent'};
  color: ${({ $active, theme }) => $active ? theme.colors.actionText : theme.colors.text1};
  box-shadow: ${({ $active, theme }) => $active ? theme.shadows.action : 'none'};
  font-weight: 680;
  font-size: 14px;
  min-height: 36px;
  padding: 6px 12px;
  &:hover[aria-pressed='false'] { color: ${({ theme }) => theme.colors.secondaryHover}; }
  @media (max-width: 480px) { padding: 6px 8px; }
`;

/**
 * Segmented time-window selector (7d / 14d / 30d / 90d / All). Scopes the
 * headline medians and run lists to the selected period so a stale run cannot
 * drag the "current" number. Reads/writes the shared selection via useWindow.
 */
export function TimeWindowControl({ label = 'Period' }: { label?: string }) {
  const { window, setWindow } = useWindow();
  return (
    <Group role="group" aria-label="Time window">
      <Eyebrow>{label}</Eyebrow>
      <Segments>
        {WINDOW_OPTIONS.map((opt) => {
          const active = opt.value === window;
          return (
            <Segment
              key={opt.label}
              type="button"
              $active={active}
              aria-pressed={active}
              onClick={() => setWindow(opt.value as TimeWindow)}
            >
              {opt.label}
            </Segment>
          );
        })}
      </Segments>
    </Group>
  );
}
