
import { useEffect, useState } from 'react';

import {
  Box,
  Paper,
  Typography,
  type SxProps,
  type Theme,
} from '@mui/material';

import {
  ArrowForward,
  Email,
  ExpandMore,
  LocalShipping,
  Menu as MenuIcon,
  Person,
  Phone,
} from '@mui/icons-material';

import { Link, useLocation } from 'react-router';

import { AppButton } from '@/components/buttons';
import { Drawer } from '@/components/extras/drawer';
import { ProgressBar } from '@/components/extras/progress-bar';
import { Logo } from '@/components/logo';
import { SectionWrap } from '@/components/sections';
import { Reveal } from '@/reusables/animation';

import { QuotationProvider } from '@/reusables/quotation';
import { useQuotationModal } from '@/reusables/quotation/use-quotation';

import { BookACallProvider } from '@/reusables/book-a-call';
import { useBookACallModal } from '@/reusables/book-a-call/use-book-a-call';

import { palette } from '@/utilities/themes';
import { navLinks } from '@/utilities/data/navbar';

/* =====================================================================
 * Constants
 * ===================================================================== */

const LABEL_TO_PATH: Record<string, string> = {
  Home: '/',
  Services: '/services',
  'Case Studies': '/case-studies',
  'News & Blogs': '/news',
  FAQs: '/faqs',
  'About Us': '/about',
};

const labelToPath = (label: string): string =>
  LABEL_TO_PATH[label] ?? '/';

const NAVBAR_HEIGHT = 84;
const SCROLL_THRESHOLD = 10;

/* =====================================================================
 * Static styles
 * ===================================================================== */

/* ── Top bar ──────────────────────────────────────────────────────── */

const TOPBAR_BUTTON_SX: SxProps<Theme> = {
  color: 'inherit',
  textTransform: 'none',
  fontSize: '0.78rem',
  fontWeight: 500,
  gap: 0.75,
  p: 0,
  minWidth: 0,
  whiteSpace: 'nowrap',
  '&:hover': {
    color: palette.white,
    bgcolor: 'transparent',
  },
};

const TOPBAR_INFO_ROW_SX: SxProps<Theme> = {
  display: 'flex',
  gap: { xs: 1.5, sm: 2.5, md: 3 },
  alignItems: 'center',
  flexWrap: 'wrap',
  minWidth: 0,
};

const TOPBAR_INFO_ITEM_SX: SxProps<Theme> = {
  display: 'flex',
  gap: 0.75,
  alignItems: 'center',
  minWidth: 0,
  whiteSpace: 'nowrap',
};

const TOPBAR_ICON_SX = {
  fontSize: 15,
  color: palette.orange,
  flexShrink: 0,
} as const;

const TOPBAR_TEXT_SX: SxProps<Theme> = {
  fontSize: { xs: '0.68rem', sm: '0.75rem', md: '0.8rem' },
  fontWeight: 500,
  lineHeight: 1.4,
};

const TOPBAR_UTILITY_ROW_SX: SxProps<Theme> = {
  display: { xs: 'none', md: 'flex' },
  gap: { md: 2, lg: 3 },
  alignItems: 'center',
  whiteSpace: 'nowrap',
  flexShrink: 0,
};

const TOPBAR_INNER_ROW_SX: SxProps<Theme> = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: { xs: 1, sm: 1.5 },
  minHeight: 30,
};

/* ── Main bar ─────────────────────────────────────────────────────── */

const MAIN_BAR_SX: SxProps<Theme> = {
  bgcolor: 'rgba(255,255,255,0.97)',
  backdropFilter: 'blur(12px)',
  borderBottom: `1px solid ${palette.line}`,
  transition: 'box-shadow 0.3s ease',
};

const NAV_GRID_SX: SxProps<Theme> = {
  display: 'grid',
  gridTemplateColumns: {
    xs: 'minmax(0, 1fr) auto',
    lg: 'minmax(150px, 0.85fr) minmax(0, 2.4fr) minmax(230px, 1fr)',
  },
  alignItems: 'center',
  height: {
    xs: 68,
    sm: 74,
    lg: NAVBAR_HEIGHT,
  },
  width: '100%',
  columnGap: {
    xs: 1.5,
    sm: 2,
    lg: 2,
    xl: 2.5,
  },
};

/* ── Logo ─────────────────────────────────────────────────────────── */

const NAV_LOGO_SX: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-start',
  width: {
    xs: 165,
    sm: 185,
    md: 200,
    lg: 220,
    xl: 240,
  },
  maxWidth: 'none',
  minWidth: 0,
  flexShrink: 0,
  overflow: 'visible',
  '& > *': {
    width: 'fit-content',
    maxWidth: 'none',
  },
  '& img': {
    display: 'block',
    width: 'auto',
    maxWidth: 'none',
    height: '90px',
    objectFit: 'contain',
  },
};

/* ── Desktop nav ──────────────────────────────────────────────────── */

const DESKTOP_NAV_SX: SxProps<Theme> = {
  display: { xs: 'none', lg: 'flex' },
  justifyContent: 'center',
  alignItems: 'center',
  gap: { lg: 0, xl: 0.25 },
  height: '100%',
  minWidth: 0,
  justifySelf: 'center',
};

const NAV_ITEM_WRAPPER_SX: SxProps<Theme> = {
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  height: '100%',
  '&:hover .nav-dropdown': {
    opacity: 1,
    visibility: 'visible',
    transform: 'translateY(0) translateX(-50%)',
  },
  '&:hover .nav-dropdown-standard': {
    opacity: 1,
    visibility: 'visible',
    transform: 'translateY(0) translateX(0)',
  },
  '&:hover .nav-expand-icon': {
    transform: 'rotate(180deg)',
  },
  '&:focus-within .nav-dropdown': {
    opacity: 1,
    visibility: 'visible',
    transform: 'translateY(0) translateX(-50%)',
  },
  '&:focus-within .nav-dropdown-standard': {
    opacity: 1,
    visibility: 'visible',
    transform: 'translateY(0) translateX(0)',
  },
};

const navLinkSx = (active: boolean): SxProps<Theme> => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 0.35,
  color: active ? palette.orange : palette.navy,
  fontWeight: 600,
  fontSize: { lg: '0.73rem', xl: '0.82rem' },
  textTransform: 'none',
  height: '100%',
  px: { lg: 0.75, xl: 1.15 },
  textDecoration: 'none',
  transition: 'color 0.2s',
  position: 'relative',
  whiteSpace: 'nowrap',
  '&:hover': {
    color: palette.orange,
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: { lg: '19px', xl: '21px' },
    left: '8px',
    right: '8px',
    height: '3px',
    bgcolor: palette.orange,
    borderRadius: '3px',
    transform: active ? 'scaleX(1)' : 'scaleX(0)',
    transformOrigin: 'left',
    transition: 'transform 0.3s ease',
  },
});

const EXPAND_ICON_SX: SxProps<Theme> = {
  transition: 'transform 0.3s',
  fontSize: 15,
};

/* ── Dropdowns ────────────────────────────────────────────────────── */

const dropdownSx = (isMega: boolean): SxProps<Theme> => ({
  position: 'absolute',
  top: 'calc(100% - 2px)',
  left: '50%',
  opacity: 0,
  visibility: 'hidden',
  transform: isMega
    ? 'translateY(10px) translateX(-50%)'
    : 'translateY(10px)',
  width: isMega ? 600 : 300,
  maxWidth: 'calc(100vw - 32px)',
  bgcolor: palette.white,
  backdropFilter: 'blur(20px)',
  border: `1px solid ${palette.line}`,
  borderRadius: '16px',
  boxShadow: '0 24px 48px -12px rgba(18,26,87,.18)',
  p: 1,
  display: 'grid',
  gridTemplateColumns: isMega ? '1fr 1fr' : '1fr',
  gap: 0.5,
  transition: 'opacity 0.2s ease, transform 0.2s ease, visibility 0.2s',
  zIndex: 100,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -12,
    left: 0,
    right: 0,
    height: 12,
  },
});

const dropdownItemSx = (active: boolean): SxProps<Theme> => ({
  display: 'flex',
  gap: 1.5,
  alignItems: 'flex-start',
  p: 1.5,
  borderRadius: '10px',
  textDecoration: 'none',
  transition: 'all 0.2s',
  bgcolor: active ? palette.peach : 'transparent',
  '&:hover': {
    bgcolor: palette.peach,
    '& .dd-icon-box': {
      bgcolor: palette.orange,
      color: palette.white,
    },
  },
  ...(active && {
    '& .dd-icon-box': {
      bgcolor: palette.orange,
      color: palette.white,
    },
    '& .dd-title': {
      color: palette.orange,
    },
  }),
});

const DROPDOWN_ICON_BOX_SX: SxProps<Theme> = {
  width: 34,
  height: 34,
  borderRadius: '8px',
  bgcolor: palette.white,
  border: `1px solid ${palette.line}`,
  color: palette.orange,
  display: 'grid',
  placeItems: 'center',
  flex: 'none',
  transition: 'all 0.2s',
};

const DROPDOWN_ICON_SX = { fontSize: 18 } as const;

const DROPDOWN_TITLE_SX: SxProps<Theme> = {
  fontWeight: 700,
  fontSize: '0.85rem',
  color: palette.navy,
  mb: 0.25,
  whiteSpace: 'nowrap',
};

const DROPDOWN_DESC_SX: SxProps<Theme> = {
  fontSize: '0.75rem',
  color: palette.muted,
  lineHeight: 1.3,
};

/* ── CTAs & burger ────────────────────────────────────────────────── */

const CTA_ROW_SX: SxProps<Theme> = {
  display: { xs: 'none', lg: 'flex' },
  gap: { lg: 0.75, xl: 1.25 },
  alignItems: 'center',
  justifySelf: 'end',
  whiteSpace: 'nowrap',
  minWidth: 0,
};

const NAV_CTA_OVERRIDE_SX = {
  fontSize: { lg: '0.7rem', xl: '0.78rem' },
  px: { lg: 1.25, xl: 2 },
  py: 0.9,
  minHeight: 40,
  whiteSpace: 'nowrap',
} as const;

const BURGER_WRAPPER_SX: SxProps<Theme> = {
  display: { xs: 'flex', lg: 'none' },
  justifySelf: 'end',
  alignItems: 'center',
  justifyContent: 'flex-end',
};

const BURGER_BUTTON_SX: SxProps<Theme> = {
  display: 'grid',
  placeItems: 'center',
  width: { xs: 40, sm: 42 },
  height: { xs: 40, sm: 42 },
  minWidth: { xs: 40, sm: 42 },
  minHeight: { xs: 40, sm: 42 },
  p: 0,
  border: `1px solid ${palette.line}`,
  borderRadius: '10px',
  color: palette.navy,
  bgcolor: palette.white,
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  '& svg': {
    fontSize: { xs: 21, sm: 22 },
  },
  '&:hover': {
    color: palette.orange,
    borderColor: palette.orange,
    bgcolor: palette.peach,
  },
  '&:focus-visible': {
    outline: `2px solid ${palette.orange}`,
    outlineOffset: 3,
  },
};

/* =====================================================================
 * Navbar Content
 * ===================================================================== */

const NavbarContent = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { pathname: currentPath } = useLocation();

  const { openQuotation } = useQuotationModal();
  const { openBookACall } = useBookACallModal();

  useEffect(() => {
    const handleScroll = () => {
      const nextScrolled = window.scrollY > SCROLL_THRESHOLD;

      setIsScrolled((prev) =>
        prev !== nextScrolled ? nextScrolled : prev,
      );
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getLinkActiveState = (
    parentPath: string,
    items?: { path?: string }[],
  ): boolean => {
    const isChildActive =
      items?.some((item) => {
        if (!item.path) return false;

        return (
          currentPath === item.path ||
          currentPath.startsWith(`${item.path}/`)
        );
      }) ?? false;

    if (isChildActive) return true;

    if (parentPath === '/') {
      return currentPath === '/' || currentPath.startsWith('/home/');
    }

    return (
      currentPath === parentPath ||
      currentPath.startsWith(`${parentPath}/`)
    );
  };

  return (
    <Box
      component="header"
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 50,
      }}
    >
      {/* Top Bar */}
      <Box
        sx={{
          bgcolor: palette.navy,
          color: palette.mist,
          fontSize: '0.8rem',
          overflow: 'hidden',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          maxHeight: isScrolled ? 0 : 60,
          opacity: isScrolled ? 0 : 1,
          py: isScrolled ? 0 : 1,
          pointerEvents: isScrolled ? 'none' : 'auto',
        }}
      >
        <SectionWrap>
          <Reveal delay={100} distance={-20} blur={0}>
            <Box sx={TOPBAR_INNER_ROW_SX}>
              <Box sx={TOPBAR_INFO_ROW_SX}>
                <Box sx={TOPBAR_INFO_ITEM_SX}>
                  <Email sx={TOPBAR_ICON_SX} />
                  <Typography sx={TOPBAR_TEXT_SX}>
                    sales@brisbanelogistics.com.au
                  </Typography>
                </Box>

                <Box sx={TOPBAR_INFO_ITEM_SX}>
                  <Phone sx={TOPBAR_ICON_SX} />
                  <Typography sx={TOPBAR_TEXT_SX}>
                    07 3348 2100
                  </Typography>
                </Box>
              </Box>

              <Box sx={TOPBAR_UTILITY_ROW_SX}>
                <AppButton
                  color="ghost"
                  size="small"
                  startIcon={<Person sx={{ fontSize: 16 }} />}
                  sx={TOPBAR_BUTTON_SX}
                >
                  Client Portal Login
                </AppButton>

                <AppButton
                  color="ghost"
                  size="small"
                  startIcon={<LocalShipping sx={{ fontSize: 16 }} />}
                  sx={TOPBAR_BUTTON_SX}
                >
                  BL Express Tracking
                </AppButton>
              </Box>
            </Box>
          </Reveal>
        </SectionWrap>
      </Box>

      {/* Main Navbar */}
      <Box
        sx={{
          ...MAIN_BAR_SX,
          boxShadow: isScrolled
            ? '0 10px 30px -18px rgba(18,26,87,.35)'
            : 'none',
        }}
      >
        <SectionWrap>
          <Box sx={NAV_GRID_SX}>
            {/* Logo */}
            <Box sx={NAV_LOGO_SX}>
              <Logo height={63} />
            </Box>

            {/* Desktop Navigation */}
            <Box
              component="nav"
              aria-label="Main navigation"
              sx={DESKTOP_NAV_SX}
            >
              {navLinks.map((link) => {
                const hasDropdown = !!link.items?.length;
                const parentPath = link.path ?? labelToPath(link.label);
                const isActive = getLinkActiveState(
                  parentPath,
                  link.items,
                );

                return (
                  <Box key={link.label} sx={NAV_ITEM_WRAPPER_SX}>
                    <Box
                      component={Link}
                      to={parentPath}
                      aria-haspopup={hasDropdown ? 'menu' : undefined}
                      aria-current={isActive ? 'page' : undefined}
                      sx={navLinkSx(isActive)}
                    >
                      <span className="nav-label">
                        {link.label}
                      </span>

                      {hasDropdown && (
                        <ExpandMore
                          className="nav-expand-icon"
                          sx={EXPAND_ICON_SX}
                        />
                      )}
                    </Box>

                    {hasDropdown && (
                      <Paper
                        elevation={0}
                        role="menu"
                        className={
                          link.isMega
                            ? 'nav-dropdown'
                            : 'nav-dropdown-standard'
                        }
                        sx={dropdownSx(!!link.isMega)}
                      >
                        {link.items!.map((item) => {
                          const Icon = item.icon;
                          const itemPath = item.path ?? parentPath;

                          const isItemActive =
                            currentPath === itemPath ||
                            currentPath.startsWith(`${itemPath}/`);

                          return (
                            <Box
                              key={item.title}
                              component={Link}
                              to={itemPath}
                              role="menuitem"
                              aria-current={
                                isItemActive ? 'page' : undefined
                              }
                              sx={dropdownItemSx(isItemActive)}
                            >
                              {Icon && (
                                <Box
                                  className="dd-icon-box"
                                  sx={DROPDOWN_ICON_BOX_SX}
                                >
                                  <Icon sx={DROPDOWN_ICON_SX} />
                                </Box>
                              )}

                              <Box sx={{ minWidth: 0 }}>
                                <Typography
                                  className="dd-title"
                                  sx={{
                                    ...DROPDOWN_TITLE_SX,
                                    color: isItemActive
                                      ? palette.orange
                                      : palette.navy,
                                  }}
                                >
                                  {item.title}
                                </Typography>

                                {item.desc && (
                                  <Typography sx={DROPDOWN_DESC_SX}>
                                    {item.desc}
                                  </Typography>
                                )}
                              </Box>
                            </Box>
                          );
                        })}
                      </Paper>
                    )}
                  </Box>
                );
              })}
            </Box>

            {/* Desktop CTAs */}
            <Box sx={CTA_ROW_SX}>
              <AppButton
                color="outline"
                size="medium"
                sx={NAV_CTA_OVERRIDE_SX}
                onClick={openBookACall}
              >
                Book a Call
              </AppButton>

              <AppButton
                color="primary"
                size="medium"
                endIcon={<ArrowForward sx={{ fontSize: 16 }} />}
                sx={NAV_CTA_OVERRIDE_SX}
                onClick={openQuotation}
              >
                Get a 3PL Quote
              </AppButton>
            </Box>

            {/* Mobile / Tablet Menu */}
            <Box sx={BURGER_WRAPPER_SX}>
              <Box
                component="button"
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={isDrawerOpen}
                aria-haspopup="dialog"
                sx={BURGER_BUTTON_SX}
              >
                <MenuIcon />
              </Box>
            </Box>
          </Box>
        </SectionWrap>

        <ProgressBar />
      </Box>

      <Drawer
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </Box>
  );
};

/* =====================================================================
 * Navbar Wrapper (Provides Contexts)
 * ===================================================================== */

export const Navbar = () => (
  <QuotationProvider>
    <BookACallProvider>
      <NavbarContent />
    </BookACallProvider>
  </QuotationProvider>
);
