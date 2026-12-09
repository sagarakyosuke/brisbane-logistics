
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Drawer as MuiDrawer,
  IconButton,
  Typography,
} from '@mui/material';

import {
  ArrowForward,
  Close,
  ExpandMore,
  LocalShipping,
  Person,
} from '@mui/icons-material';

import { useLocation, useNavigate } from 'react-router';

import { AppButton } from '@/components/buttons';
import { Logo } from '@/components/logo';

import { navLinks } from '@/utilities/data/navbar';

import { palette } from '@/utilities/themes';

import { useQuotationModal } from '@/reusables/quotation/use-quotation';
import { useBookACallModal } from '@/reusables/book-a-call/use-book-a-call';

/* =====================================================================
 * Types
 * ===================================================================== */

interface DrawerProps {
  open: boolean;
  onClose: () => void;
}

/* =====================================================================
 * Route mapping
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

/* =====================================================================
 * Shared styles
 * ===================================================================== */

const PRIMARY_NAV_BUTTON_SX = {
  width: '100%',
  justifyContent: 'flex-start',
  color: palette.navy,
  fontWeight: 700,
  fontSize: '0.93rem',
  textTransform: 'none',
  px: 1.5,
  py: 1.25,
  minHeight: 48,
  borderBottom: `1px solid ${palette.line}`,
  borderRadius: 0,
  transition: 'all 0.2s ease',
  '&:hover': {
    color: palette.orange,
    bgcolor: palette.peach,
  },
} as const;

const SUB_ITEM_BUTTON_SX = {
  width: '100%',
  justifyContent: 'flex-start',
  gap: 1.25,
  color: palette.muted,
  textTransform: 'none',
  fontWeight: 500,
  fontSize: '0.84rem',
  px: 1,
  py: 0.9,
  minHeight: 42,
  borderRadius: '8px',
  transition: 'all 0.2s ease',
  '&:hover': {
    color: palette.navy,
    bgcolor: palette.peach,
    '& .dd-icon-box': {
      bgcolor: palette.orange,
      color: palette.white,
    },
  },
} as const;

const SUB_ITEM_ICON_SX = {
  width: 30,
  height: 30,
  borderRadius: '7px',
  bgcolor: palette.white,
  border: `1px solid ${palette.line}`,
  color: palette.orange,
  display: 'grid',
  placeItems: 'center',
  flex: 'none',
  transition: 'all 0.2s ease',
} as const;

const PORTAL_LINK_SX = {
  width: '100%',
  justifyContent: 'flex-start',
  color: palette.muted,
  textTransform: 'none',
  fontSize: '0.8rem',
  minHeight: 34,
  '&:hover': {
    color: palette.orange,
    bgcolor: 'transparent',
  },
} as const;

const DRAWER_CTA_OVERRIDE_SX = {
  py: 1.1,
  minHeight: 44,
  borderRadius: '10px',
  fontSize: '0.85rem',
} as const;

/* =====================================================================
 * Static MUI slot styles
 * ===================================================================== */

const DRAWER_PAPER_SX = {
  width: {
    xs: 300,
    sm: 320,
  },
  maxWidth: '88vw',
  height: '100%',
  boxSizing: 'border-box',
  bgcolor: palette.white,
  p: {
    xs: 1.75,
    sm: 2,
  },
  pt: 'calc(env(safe-area-inset-top, 0px) + 72px)',
  pb: 'calc(env(safe-area-inset-bottom, 0px) + 14px)',
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
  borderLeft: `1px solid ${palette.line}`,
  boxShadow: '-12px 0 40px rgba(18,26,87,0.12)',
} as const;

const HEADER_SX = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-start',
  minHeight: 55,
  mb: 1.5,
  pb: 1.75,
  borderBottom: `1px solid ${palette.line}`,
  flexShrink: 0,
} as const;

const DRAWER_LOGO_SX = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-start',
  width: 200,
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
    height: '78px',
    objectFit: 'contain',
  },
} as const;

const CLOSE_BUTTON_SX = {
  position: 'fixed',
  top: 'calc(env(safe-area-inset-top, 0px) + 16px)',
  right: 16,
  zIndex: (theme: { zIndex: { modal: number } }) =>
    theme.zIndex.modal + 2,
  width: 40,
  height: 40,
  border: `1px solid ${palette.line}`,
  borderRadius: '10px',
  color: palette.navy,
  bgcolor: palette.white,
  boxShadow: '0 4px 16px rgba(18,26,87,0.12)',
  transition: 'all 0.2s ease',
  '& svg': {
    fontSize: 19,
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
} as const;

const NAV_SCROLL_SX = {
  flex: '1 1 auto',
  minHeight: 0,
  overflowY: 'auto',
  overflowX: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  scrollbarWidth: 'thin',
  scrollbarColor: `${palette.line} transparent`,
  overscrollBehavior: 'contain',
  '&::-webkit-scrollbar': {
    width: 4,
  },
  '&::-webkit-scrollbar-thumb': {
    bgcolor: palette.line,
    borderRadius: 4,
  },
} as const;

const ACCORDION_SX = {
  borderBottom: `1px solid ${palette.line}`,
  '&:before': {
    display: 'none',
  },
  bgcolor: 'transparent',
  boxShadow: 'none',
  '&.Mui-expanded': {
    my: 0,
  },
} as const;

const ACCORDION_SUMMARY_SX = {
  px: 1.5,
  minHeight: 48,
  '& .MuiAccordionSummary-content': {
    my: 1.4,
  },
  '&.Mui-expanded': {
    minHeight: 48,
  },
} as const;

const ACCORDION_DETAILS_SX = {
  px: 1,
  pb: 1.25,
  pt: 0,
  display: 'grid',
  gap: 0.4,
} as const;

const FOOTER_SX = {
  display: 'grid',
  gap: 1,
  flexShrink: 0,
  mt: 1.5,
  pt: 1.5,
  borderTop: `1px solid ${palette.line}`,
  bgcolor: palette.white,
} as const;

const PORTAL_CONTAINER_SX = {
  display: 'flex',
  flexDirection: 'column',
  gap: 0.2,
  mt: 0.5,
} as const;

const EXPAND_ICON_SX = {
  color: palette.navy,
  transition: 'transform 0.2s ease',
  fontSize: 22,
} as const;

const EXPAND_ICON = <ExpandMore sx={EXPAND_ICON_SX} />;

/* =====================================================================
 * Drawer
 * ===================================================================== */

export const Drawer = ({ open, onClose }: DrawerProps) => {
  const navigate = useNavigate();
  const { pathname: currentPath } = useLocation();

  const { openQuotation } = useQuotationModal();
  const { openBookACall } = useBookACallModal();

  const go = (path: string) => {
    onClose();
    navigate(path);
  };

  const isPathActive = (path: string) => {
    if (path === '/') return currentPath === '/';

    return (
      currentPath === path ||
      currentPath.startsWith(`${path}/`)
    );
  };

  const isLinkActive = (
    parentPath: string,
    items?: { path?: string }[],
  ) => {
    if (isPathActive(parentPath)) return true;

    return (
      items?.some((item) =>
        item.path ? isPathActive(item.path) : false,
      ) ?? false
    );
  };

  return (
    <MuiDrawer
      anchor="right"
      open={open}
      onClose={() => {
        // Drawer closes through its explicit close button or navigation.
      }}
      slotProps={{
        paper: {
          sx: DRAWER_PAPER_SX,
          role: 'dialog',
          'aria-modal': true,
          'aria-label': 'Mobile navigation',
        },
      }}
    >
      {/* Floating Close Button */}
      <IconButton
        onClick={onClose}
        aria-label="Close menu"
        sx={CLOSE_BUTTON_SX}
      >
        <Close fontSize="small" />
      </IconButton>

      {/* Header */}
      <Box sx={HEADER_SX}>
        <Box sx={DRAWER_LOGO_SX}>
          <Logo height={50} />
        </Box>
      </Box>

      {/* Navigation */}
      <Box
        component="nav"
        aria-label="Mobile navigation"
        sx={NAV_SCROLL_SX}
      >
        {navLinks.map((link) => {
          const parentPath = link.path ?? labelToPath(link.label);
          const active = isLinkActive(parentPath, link.items);

          const activeColor = active
            ? palette.orange
            : palette.navy;

          // No sub-items: regular navigation button
          if (!link.items || link.items.length === 0) {
            return (
              <AppButton
                key={link.label}
                color="ghost"
                size="medium"
                onClick={() => go(parentPath)}
                aria-current={active ? 'page' : undefined}
                sx={{
                  ...PRIMARY_NAV_BUTTON_SX,
                  color: activeColor,
                  ...(active && {
                    bgcolor: palette.peach,
                  }),
                }}
              >
                {link.label}
              </AppButton>
            );
          }

          // Has sub-items: accordion
          return (
            <Accordion
              key={link.label}
              disableGutters
              elevation={0}
              defaultExpanded={active}
              sx={ACCORDION_SX}
            >
              <AccordionSummary
                expandIcon={EXPAND_ICON}
                aria-controls={`${link.label}-navigation-content`}
                id={`${link.label}-navigation-header`}
                sx={ACCORDION_SUMMARY_SX}
              >
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: '0.93rem',
                    color: activeColor,
                  }}
                >
                  {link.label}
                </Typography>
              </AccordionSummary>

              <AccordionDetails
                id={`${link.label}-navigation-content`}
                sx={ACCORDION_DETAILS_SX}
              >
                {link.items.map((item) => {
                  const Icon = item.icon;
                  const itemPath = item.path ?? parentPath;
                  const isItemActive = isPathActive(itemPath);

                  return (
                    <AppButton
                      key={item.title}
                      color="ghost"
                      size="medium"
                      onClick={() => go(itemPath)}
                      aria-current={
                        isItemActive ? 'page' : undefined
                      }
                      sx={{
                        ...SUB_ITEM_BUTTON_SX,
                        ...(isItemActive && {
                          color: palette.orange,
                          bgcolor: palette.peach,
                          '& .dd-icon-box': {
                            bgcolor: palette.orange,
                            color: palette.white,
                            borderColor: palette.orange,
                          },
                        }),
                      }}
                    >
                      {Icon && (
                        <Box
                          className="dd-icon-box"
                          sx={SUB_ITEM_ICON_SX}
                        >
                          <Icon sx={{ fontSize: 16 }} />
                        </Box>
                      )}

                      {item.title}
                    </AppButton>
                  );
                })}
              </AccordionDetails>
            </Accordion>
          );
        })}
      </Box>

      {/* Bottom CTAs & Links */}
      <Box sx={FOOTER_SX}>
        <AppButton
          color="primary"
          size="medium"
          fullWidth
          endIcon={<ArrowForward />}
          onClick={() => {
            onClose();
            openQuotation();
          }}
          sx={DRAWER_CTA_OVERRIDE_SX}
        >
          Get a 3PL Quote
        </AppButton>

        <AppButton
          color="outline"
          size="medium"
          fullWidth
          onClick={() => {
            onClose();
            openBookACall();
          }}
          sx={DRAWER_CTA_OVERRIDE_SX}
        >
          Book a Call
        </AppButton>

        {/* Client Portals */}
        <Box sx={PORTAL_CONTAINER_SX}>
          <AppButton
            color="ghost"
            size="small"
            startIcon={<Person />}
            sx={PORTAL_LINK_SX}
          >
            Client Portal Login
          </AppButton>

          <AppButton
            color="ghost"
            size="small"
            startIcon={<LocalShipping />}
            sx={PORTAL_LINK_SX}
          >
            BL Express Tracking
          </AppButton>
        </Box>
      </Box>
    </MuiDrawer>
  );
};
