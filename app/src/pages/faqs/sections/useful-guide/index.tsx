
import { createElement, type ElementType } from 'react';
import { Box, Typography, Skeleton, type SxProps, type Theme } from '@mui/material';
import {
  ArrowForward,
  Description,
  Inventory,
  ShoppingCart,
  Refresh,
  MessageOutlined,
} from '@mui/icons-material';
import { Link } from 'react-router';

/* ======================================================================================
 * API Hooks: API & Context
 * ====================================================================================== */
import { useGetUsefulGuideQuery } from '@/utilities/hooks/api';

/* ======================================================================================
 * Interfaces/Types: Data Values
 * ====================================================================================== */
import type { UsefulGuideItem } from '@/utilities/data/faqs/useful-guide';

/* ======================================================================================
 * Base Component: Component & Context
 * ====================================================================================== */
import { Section, SectionWrap, SectionEyebrow } from '@/components/sections';

/* ======================================================================================
 * Reusables: Component & Context
 * ====================================================================================== */
import Fallback from '@/reusables/fallback';
import { useFallback } from '@/reusables/fallback/use-fallback';

/* ======================================================================================
 * Themes: Theme Pallete Context
 * ====================================================================================== */
import { palette, shadows } from '@/utilities/themes';

/* ======================================================================================
 * Static styles
 * ====================================================================================== */

const HEADER_WRAP_SX: SxProps<Theme> = {
  mb: 6,
};

/* ======================================================================================
 * Icon Mapping
 * ====================================================================================== */

const ICONS: Record<string, ElementType> = {
  description: Description,
  inventory: Inventory,
  shopping_cart: ShoppingCart,
};

const DynamicIcon = ({ iconKey, sx }: { iconKey: string; sx?: SxProps<Theme> }) => {
  const Icon = ICONS[iconKey] || Description;
  return createElement(Icon, { sx });
};

const TITLE_SX: SxProps<Theme> = {
  fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
  fontWeight: 800,
  color: palette.navy,
  lineHeight: 1.1,
  mt: 1.5,
};

const GRID_SX: SxProps<Theme> = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
  gap: 3,
};

const CARD_SX: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  bgcolor: palette.white,
  p: 4,
  borderRadius: '20px',
  border: `1px solid ${palette.line}`,
  textDecoration: 'none',
  transition: 'all 0.3s ease',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-6px)',
    boxShadow: shadows.base,
    borderColor: 'transparent',
    '& .arrow-icon': { transform: 'translateX(6px)' },
    '& .icon-box': {
      bgcolor: palette.orange,
      color: palette.white,
      transform: 'scale(1.05) rotate(-5deg)',
    },
  },
};

const ICON_BOX_SX: SxProps<Theme> = {
  width: 56,
  height: 56,
  borderRadius: '16px',
  bgcolor: palette.peach,
  color: palette.orange,
  display: 'grid',
  placeItems: 'center',
  mb: 3,
  transition: 'all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)',
};

const CARD_TITLE_SX: SxProps<Theme> = {
  fontSize: '1.15rem',
  fontWeight: 700,
  color: palette.navy,
  mb: 1.5,
  lineHeight: 1.3,
};

const CARD_DESC_SX: SxProps<Theme> = {
  fontSize: '0.95rem',
  color: palette.muted,
  lineHeight: 1.6,
  mb: 4,
  flexGrow: 1,
};

const LINK_SX: SxProps<Theme> = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 1,
  fontWeight: 700,
  fontSize: '0.9rem',
  color: palette.navy,
  mt: 'auto',
};

const ARROW_SX: SxProps<Theme> = {
  fontSize: 18,
  color: palette.orange,
  transition: 'transform 0.3s ease',
};

/* =====================================================================
 * Loading State
 * ===================================================================== */

const LoadingState = () => (
  <Section skipAlternate={false}>
    <SectionWrap>
      <Box sx={HEADER_WRAP_SX}>
        <Skeleton width={180} height={22} />
        <Skeleton width="55%" height={48} sx={{ mt: 1.5 }} />
      </Box>

      <Box sx={GRID_SX}>
        {[1, 2, 3].map((item) => (
          <Box
            key={item}
            sx={{
              ...CARD_SX,
              pointerEvents: 'none',
              '&:hover': {
                transform: 'none',
                boxShadow: 'none',
                borderColor: palette.line,
              },
            }}
          >
            <Skeleton variant="rounded" width={56} height={56} sx={{ mb: 3 }} />
            <Skeleton width="75%" height={28} />
            <Skeleton width="100%" height={20} sx={{ mt: 1 }} />
            <Skeleton width="90%" height={20} />
            <Skeleton width={100} height={22} sx={{ mt: 3 }} />
          </Box>
        ))}
      </Box>
    </SectionWrap>
  </Section>
);

/* =====================================================================
 * Component
 * ===================================================================== */

export const UsefulGuideSection = () => {
  const { data, isLoading, isError, refetch } = useGetUsefulGuideQuery();

  const usefulGuideData = data as
    | {
        eyebrow: string;
        title: string;
        guides: (UsefulGuideItem & { iconKey: string })[];
      }
    | undefined;

  const guides = usefulGuideData?.guides ?? [];

  /* =====================================================================
   * Centralized Fallback
   * ===================================================================== */

  const fallback = useFallback({
    isError,
    isEmpty: !isLoading && !isError && guides.length === 0,

    onRetry: () => void refetch(),

    error: {
      icon: <Refresh />,
      eyebrow: 'Useful guides',
      title: "We couldn't load the useful guides.",
      description:
        'Something interrupted the request. Please try again in a moment.',
    },

    empty: {
      icon: <MessageOutlined />,
      eyebrow: 'Useful guides',
      title: 'Helpful resources are on the way.',
      description:
        'We are preparing practical guides and helpful resources to support your warehousing and logistics decisions. Please check back soon.',
    },
  });

  /* =====================================================================
   * Loading State
   * ===================================================================== */

  if (isLoading) {
    return <LoadingState />;
  }

  /* =====================================================================
   * Error / Empty State
   * ===================================================================== */

  if (fallback) {
    return <Fallback {...fallback} />;
  }

  /* =====================================================================
   * Successful Content
   * ===================================================================== */

  return (
    <Section skipAlternate={false}>
      <SectionWrap>
        <Box sx={HEADER_WRAP_SX}>
          <SectionEyebrow>{usefulGuideData?.eyebrow}</SectionEyebrow>

          <Typography component="h2" sx={TITLE_SX}>
            {usefulGuideData?.title}
          </Typography>
        </Box>

        <Box sx={GRID_SX}>
          {guides.map((guide) => (
            <Box key={guide.id} component={Link} to={guide.path} sx={CARD_SX}>
              <Box className="icon-box" sx={ICON_BOX_SX}>
                <DynamicIcon iconKey={guide.iconKey} sx={{ fontSize: 24 }} />
              </Box>

              <Typography component="h3" sx={CARD_TITLE_SX}>
                {guide.title}
              </Typography>

              <Typography sx={CARD_DESC_SX}>{guide.desc}</Typography>

              <Box sx={LINK_SX}>
                Read more
                <ArrowForward className="arrow-icon" sx={ARROW_SX} />
              </Box>
            </Box>
          ))}
        </Box>
      </SectionWrap>
    </Section>
  );
};
