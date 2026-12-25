import { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, useMatch } from 'react-router-dom';
import styled, { css, keyframes } from 'styled-components';

import { compactAction, primaryAction } from '../theme/actions';
import { TimeWindowControl } from './TimeWindowControl';
import { FoxlightMark } from './FoxlightMark/FoxlightMark';

/** Shared Foxlight toolbar with ledger routes and a persistent time window. */
const slideDown = keyframes`
  from { opacity: 0; transform: translateY(-14px); }
  to   { opacity: 1; transform: none; }
`;

const Shell = styled.div`
  min-height: 100%;
  display: flex;
  flex-direction: column;
`;

const Floater = styled.div`
  position: fixed;
  top: 16px;
  left: 0;
  right: 0;
  z-index: ${({ theme }) => theme.zIndex.nav};
  display: flex;
  justify-content: center;
  padding: 0 24px;
  pointer-events: none;
  animation: ${slideDown} 0.5s ease backwards;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  @media (max-width: 768px) {
    top: 10px;
    padding: 0 12px;
  }
`;

const Pill = styled.nav`
  pointer-events: auto;
  width: 100%;
  max-width: 1180px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.toolbarGap};
  padding: ${({ theme }) => theme.spacing.toolbarPadding};
  background: ${({ theme }) => theme.colors.navSurface};
  backdrop-filter: blur(24px) saturate(1.6);
  -webkit-backdrop-filter: blur(24px) saturate(1.6);
  border: 1px solid ${({ theme }) => theme.colors.navBorder};
  border-radius: ${({ theme }) => theme.radii.pill};
  box-shadow: ${({ theme }) => theme.shadows.nav};

  @media (max-width: 768px) {
    gap: ${({ theme }) => theme.spacing.toolbarMobileGap};
    padding: ${({ theme }) => theme.spacing.toolbarMobilePadding};
  }
`;

const BrandGroup = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.brandGap};
  white-space: nowrap;
  letter-spacing: -0.04em;
`;

const Brand = styled.a`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.brandGap};
  font-size: 17px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text1};

  @media (max-width: 480px) {
    font-size: 15px;
    svg { height: 28px; width: auto; }
  }
`;

const SectionLink = styled(NavLink)`
  font-size: 16px;
  color: ${({ theme }) => theme.colors.moonDim};
  &:hover { color: ${({ theme }) => theme.colors.navActive}; }

  @media (max-width: 480px) { display: none; }
`;

const Links = styled.div`
  display: flex;
  gap: 2px;

  @media (max-width: 996px) { display: none; }
`;

const NavItem = styled(NavLink)`
  display: block;
  font-size: 14px;
  font-weight: 520;
  line-height: 1.68;
  color: ${({ theme }) => theme.colors.navLink};
  padding: ${({ theme }) => theme.spacing.navLinkPadding};
  border-radius: ${({ theme }) => theme.radii.sm};
  white-space: nowrap;
  transition: color 0.18s ease, background 0.18s ease;

  &:hover, &:focus-visible, &.active {
    color: ${({ theme }) => theme.colors.navActive};
    background: ${({ theme }) => theme.colors.border0};
  }
  @media (max-width: 1130px) { padding-inline: 7px; }
  @media (max-width: 996px) { padding: 12px; font-size: 16px; }
`;

const NavCta = styled.a`
  ${primaryAction}
  ${compactAction}
  white-space: nowrap;
  @media (max-width: 480px) {
    font-size: 12px;
    padding: ${({ theme }) => theme.spacing.toolbarActionMobile};
  }
`;

const MenuButton = styled.button`
  display: none;
  @media (max-width: 996px) { display: grid; }
  place-items: center;
  width: 36px;
  height: 40px;
  cursor: pointer;
  border: 0;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: transparent;
  color: ${({ theme }) => theme.colors.navLink};
  &:hover { color: ${({ theme }) => theme.colors.navActive}; }
`;

const Drawer = styled.dialog`
  inset: 0 auto 0 0;
  margin: 0;
  height: 100%;
  max-height: none;
  width: min(360px, 90vw);
  padding: ${({ theme }) => theme.spacing.md};
  border: 1px solid ${({ theme }) => theme.colors.navBorder};
  color: ${({ theme }) => theme.colors.text1};
  background: ${({ theme }) => theme.colors.dusk};
  &::backdrop { background: rgba(4, 6, 15, 0.76); }
  button { margin-left: auto; }
`;

/* Fixed nav means content clears it with top padding (52px pill + offsets). */
const Main = styled.main`
  flex: 1;
  position: relative;
  z-index: 1;
  padding-top: 92px;

  @media (max-width: 768px) {
    padding-top: 78px;
  }
`;

/* Global, persistent period selector: one control that scopes every page's
   data to the selected window. Aligned to the page content width. */
const PeriodBar = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: ${({ theme }) => `0 ${theme.spacing.lg}`};
  display: flex;
  justify-content: flex-end;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: ${({ theme }) => `0 ${theme.spacing.md}`};
    justify-content: flex-start;
  }
`;

const FooterWrapper = styled.footer`
  position: relative;
  z-index: 1;
  border-top: 1px solid ${({ theme }) => theme.colors.border0};
  padding: 48px 40px 36px;
  background-color: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(7px);
  -webkit-backdrop-filter: blur(24px) saturate(1.6) brightness(1.1);

  @media (max-width: 768px) {
    padding: 36px 20px;
  }
`;

const FooterTop = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 36px;
`;

const FooterBrand = styled.div`
  font-family: ${({ theme }) => theme.typography.fontFamily.display};
  font-size: 17px;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text1};
  letter-spacing: -0.3px;
`;

const Columns = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 40px;
  margin-bottom: 40px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
    gap: 28px;
  }
`;

const ColumnHeading = styled.div`
  font-family: ${({ theme }) => theme.typography.fontFamily.mono};
  font-size: 10px;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text1};
  letter-spacing: 0.7px;
  text-transform: uppercase;
  margin-bottom: 16px;
`;

const columnLinkCss = css`
  display: block;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text3};
  text-decoration: none;
  padding: 4px 0;
  transition: color 0.18s ease;

  &:visited {
    color: ${({ theme }) => theme.colors.text3};
  }

  &:hover {
    color: ${({ theme }) => theme.colors.text1};
  }
`;

const ColumnLink = styled.a`
  ${columnLinkCss}
`;

/* Internal ledger routes go through the router (respects the configured
   base path, no full-page reload); external links stay plain anchors. */
const ColumnRouteLink = styled(Link)`
  ${columnLinkCss}
`;

const FooterBottom = styled.div`
  border-top: 1px solid ${({ theme }) => theme.colors.border0};
  padding-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Copy = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.text3};
`;

const NAV = [
  { to: '/', label: 'Explorer', end: true },
  { to: '/runs', label: 'Runs' },
  { to: '/suites', label: 'Suites' },
  { to: '/hardware', label: 'Hardware' },
  { to: '/compare', label: 'Compare' },
  { to: '/methodology', label: 'Methodology' },
];

const FOOTER_COLUMNS = [
  {
    heading: 'Benchmarks',
    links: [
      { label: 'Explorer', href: '/' },
      { label: 'Runs', href: '/runs' },
      { label: 'Suites', href: '/suites' },
      { label: 'Hardware', href: '/hardware' },
      { label: 'Compare', href: '/compare' },
      { label: 'Methodology', href: '/methodology' },
    ],
  },
  {
    heading: 'Products',
    links: [
      { label: 'Skulk™', href: 'https://foxlight.ai/products/skulk' },
      { label: 'Foxmemory™', href: 'https://foxlight.ai/products/foxmemory' },
      { label: 'Foxden™', href: 'https://foxlight.ai/products/foxden' },
      { label: 'Open Source', href: 'https://foxlight.ai/open' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Vision', href: 'https://foxlight.ai/vision' },
      { label: 'Foundation', href: 'https://foxlight.ai/foundation' },
      { label: 'Blog', href: 'https://foxlight.ai/blog' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy', href: 'https://foxlight.ai/legal/privacy' },
      { label: 'Terms', href: 'https://foxlight.ai/legal/terms' },
      {
        label: 'GitHub',
        href: 'https://github.com/Foxlight-Foundation',
        external: true,
      },
    ],
  },
];

export function Layout() {
  const explorer = useMatch('/');
  const drawer = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 997px)');
    const close = () => drawer.current?.close();
    desktop.addEventListener('change', close);
    return () => desktop.removeEventListener('change', close);
  }, []);

  return (
    <Shell>
      <Floater>
        <Pill aria-label="Primary">
          <BrandGroup>
            <MenuButton type="button" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6">
                <path d="M3 5h18M3 12h18M3 19h18" />
              </svg>
            </MenuButton>
            <Brand href="https://foxlight.ai" aria-label="FoxlightAI home">
              <FoxlightMark height={34} />
              FoxlightAI™
            </Brand>
            <SectionLink to="/" end>
              Benchmarks
            </SectionLink>
          </BrandGroup>
          <Links>
            {NAV.map((n) => (
              <NavItem key={n.to} to={n.to} end={n.end}>
                {n.label}
              </NavItem>
            ))}
          </Links>
          <NavCta href="https://foxlight.ai/products/skulk">Get Skulk™</NavCta>
        </Pill>
      </Floater>
      <Drawer ref={drawer} aria-label="Benchmark navigation">
        <MenuButton type="button" aria-label="Close navigation" onClick={() => drawer.current?.close()}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6">
            <path d="m5 5 14 14M5 19 19 5" />
          </svg>
        </MenuButton>
        <nav aria-label="Mobile navigation">
          {NAV.map((n) => (
            <NavItem key={n.to} to={n.to} end={n.end} onClick={() => drawer.current?.close()}>
              {n.label}
            </NavItem>
          ))}
        </nav>
      </Drawer>
      <Main>
        {!explorer && <PeriodBar><TimeWindowControl /></PeriodBar>}
        <Outlet />
      </Main>
      <FooterWrapper>
        <FooterTop>
          <FoxlightMark width={34} height={34} />
          <FooterBrand>FoxlightAI™</FooterBrand>
        </FooterTop>
        <Columns>
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <ColumnHeading>{col.heading}</ColumnHeading>
              {col.links.map((link) =>
                link.href.startsWith('/') ? (
                  <ColumnRouteLink key={link.href} to={link.href}>
                    {link.label}
                  </ColumnRouteLink>
                ) : (
                  <ColumnLink
                    key={link.href}
                    href={link.href}
                    {...('external' in link && link.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    {link.label}
                  </ColumnLink>
                ),
              )}
            </div>
          ))}
        </Columns>
        <FooterBottom>
          <Copy>© 2026 FoxlightAI Inc.</Copy>
          <Copy>
            FoxlightAI, Skulk, the Foxlight logo, and the Skulk logo are trademarks of FoxlightAI Inc.
          </Copy>
        </FooterBottom>
      </FooterWrapper>
    </Shell>
  );
}
