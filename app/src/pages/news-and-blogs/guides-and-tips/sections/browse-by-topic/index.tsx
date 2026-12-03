
import { createElement, type ElementType } from 'react';

import {
  Box,
  Typography,
  Button,
  Skeleton,
  type SxProps,
  type Theme,
} from '@mui/material';

import {
  ArrowForward,
  Warehouse,
  Inventory,
  BarChart,
  LocalShipping,
  Refresh,
} from '@mui/icons-material';

import { Link } from 'react-router';

import { Section, SectionWrap } from '@/components/sections';
import { palette, shadows } from '@/utilities/themes';

import { useGetBrowseByTopicQuery } from '@/pages/news-and-blogs/guides-and-tips/sections/api-hook';

/* =====================================================================
 * Icon Mapping
 * ===================================================================== */

const ICONS: Record<string, ElementType> = {
  warehouse: Warehouse,
  inventory: Inventory,
  bar_chart: BarChart,
  local_shipping: LocalShipping,
};

const DynamicIcon = ({
  iconKey,
  sx,
}: {
  iconKey: string;
  sx?: SxProps<Theme>;
}) => {
  const Icon = ICONS[iconKey] || Warehouse;

  return createElement(Icon, { sx });
};

/* =====================================================================
 * Static styles
 * ===================================================================== */

const TITLE_SX: SxProps<Theme> = {
  fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
  fontWeight: 800,
  color: palette.navy,
  mb: 4,
};

const GRID_SX: SxProps<Theme> = {
  display: 'grid',
  gridTemplateColumns: {
    xs: '1fr',
    sm: 'repeat(2, 1fr)',
    md: 'repeat(4, 1fr)',
  },
  gap: 3,
};

const CARD_SX: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  bgcolor: palette.white,
  p: 3,
  borderRadius: '16px',
  border: `1px solid ${palette.line}`,
  textDecoration: 'none',
  transition: 'transform 0.3s, box-shadow 0.3s',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: shadows.base,
    '& .arrow-icon': { transform: 'translateX(4px)' },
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
};

const CARD_TITLE_SX: SxProps<Theme> = {
  fontSize: '1.1rem',
  fontWeight: 700,
  color: palette.navy,
  mb: 1,
};

const CARD_DESC_SX: SxProps<Theme> = {
  fontSize: '0.95rem',
  color: palette.muted,
  lineHeight: 1.5,
  mb: 3,
  flexGrow: 1,
};

const LINK_SX: SxProps<Theme> = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 1,
  fontWeight: 700,
  fontSize: '0.9rem',
  color: palette.navy,
};

const ARROW_SX: SxProps<Theme> = {
  fontSize: 18,
  color: palette.orange,
  transition: 'transform 0.2s',
};

/* =====================================================================
 * Fallback styles
 * ===================================================================== */

const FALLBACK_CARD_SX: SxProps<Theme> = {
  gridColumn: '1 / -1',
  minHeight: 300,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  gap: 2,
  p: { xs: 3, md: 5 },
  bgcolor: palette.white,
  border: `1px solid ${palette.line}`,
  borderLeft: `4px solid ${palette.orange}`,
  borderRadius: '16px',
  boxShadow: shadows.base,
};

const FALLBACK_ICON_SX: SxProps<Theme> = {
  width: 68,
  height: 68,
  borderRadius: '50%',
  bgcolor: palette.mist,
  color: palette.navy,
  display: 'grid',
  placeItems: 'center',
  mb: 1,
};

const FALLBACK_TITLE_SX: SxProps<Theme> = {
  fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)',
  fontWeight: 800,
  color: palette.navy,
  lineHeight: 1.2,
};

const FALLBACK_DESCRIPTION_SX: SxProps<Theme> = {
  fontSize: '1rem',
  color: palette.muted,
  lineHeight: 1.7,
  maxWidth: 480,
};

const FALLBACK_LABEL_SX: SxProps<Theme> = {
  fontSize: '0.75rem',
  fontWeight: 800,
  color: palette.orange,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
};

/* =====================================================================
 * Component
 * ===================================================================== */

export const BrowseByTopicSection = () => {
  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useGetBrowseByTopicQuery();

  const topics = data?.topics ?? [];

  /* ---------------------------------------------------------------------
   * Loading State
   * --------------------------------------------------------------------- */

  if (isLoading) {
    return (
      <Section tone="mist" skipAlternate>
        <SectionWrap>
          <Skeleton
            variant="text"
            sx={{
              width: { xs: '65%', md: '35%' },
              height: 48,
              mb: 4,
            }}
          />

          <Box sx={GRID_SX}>
            {Array.from({ length: 4 }).map((_, index) => (
              <Box key={index} sx={CARD_SX}>
                <Skeleton
                  variant="rounded"
                  width={56}
                  height={56}
                  sx={{ borderRadius: '16px', mb: 3 }}
                />

                <Skeleton variant="text" width="80%" height={30} />

                <Skeleton variant="text" width="100%" />
                <Skeleton variant="text" width="75%" />

                <Skeleton
                  variant="text"
                  width="35%"
                  height={24}
                  sx={{ mt: 2 }}
                />
              </Box>
            ))}
          </Box>
        </SectionWrap>
      </Section>
    );
  }

  /* ---------------------------------------------------------------------
   * Error State
   * --------------------------------------------------------------------- */

  if (isError && !data) {
    return (
      <Section tone="mist" skipAlternate>
        <SectionWrap>
          <Box sx={GRID_SX}>
            <Box sx={FALLBACK_CARD_SX}>
              <Box sx={FALLBACK_ICON_SX}>
                <Refresh sx={{ fontSize: 34 }} />
              </Box>

              <Typography sx={FALLBACK_LABEL_SX}>
                Guides & Tips
              </Typography>

              <Typography component="h2" sx={FALLBACK_TITLE_SX}>
                Unable to load topics
              </Typography>

              <Typography sx={FALLBACK_DESCRIPTION_SX}>
                We couldn't load the available topics right now.
                Please try again in a moment.
              </Typography>

              <Button
                variant="outlined"
                startIcon={<Refresh />}
                onClick={() => refetch()}
                sx={{
                  mt: 1,
                  px: 3,
                  py: 1,
                  borderRadius: '10px',
                  borderColor: palette.navy,
                  color: palette.navy,
                  fontWeight: 700,
                  '&:hover': {
                    borderColor: palette.orange,
                    color: palette.orange,
                    bgcolor: 'transparent',
                  },
                }}
              >
                Try Again
              </Button>
            </Box>
          </Box>
        </SectionWrap>
      </Section>
    );
  }

  /* ---------------------------------------------------------------------
   * Empty State
   * --------------------------------------------------------------------- */

  if (!data || topics.length === 0) {
    return (
      <Section tone="mist" skipAlternate>
        <SectionWrap>
          <Box sx={GRID_SX}>
            <Box sx={FALLBACK_CARD_SX}>
              <Box sx={FALLBACK_ICON_SX}>
                <Warehouse sx={{ fontSize: 34 }} />
              </Box>

              <Typography sx={FALLBACK_LABEL_SX}>
                Guides & Tips
              </Typography>

              <Typography component="h2" sx={FALLBACK_TITLE_SX}>
                Topics are coming soon
              </Typography>

              <Typography sx={FALLBACK_DESCRIPTION_SX}>
                We're preparing useful topics and practical insights
                to help you better understand warehousing, inventory
                management, and logistics.
              </Typography>
            </Box>
          </Box>
        </SectionWrap>
      </Section>
    );
  }

  /* ---------------------------------------------------------------------
   * Success State
   * --------------------------------------------------------------------- */

  return (
    <Section tone="mist" skipAlternate>
      <SectionWrap>
        <Typography component="h2" sx={TITLE_SX}>
          {data.title}
        </Typography>

        <Box sx={GRID_SX}>
          {topics.map((topic) => (
            <Box
              key={topic.id}
              component={Link}
              to={topic.path}
              sx={CARD_SX}
            >
              <Box sx={ICON_BOX_SX}>
                <DynamicIcon
                  iconKey={topic.iconKey}
                  sx={{ fontSize: 32 }}
                />
              </Box>

              <Typography component="h3" sx={CARD_TITLE_SX}>
                {topic.title}
              </Typography>

              <Typography sx={CARD_DESC_SX}>
                {topic.desc}
              </Typography>

              <Box sx={LINK_SX}>
                Explore
                <ArrowForward className="arrow-icon" sx={ARROW_SX} />
              </Box>
            </Box>
          ))}
        </Box>
      </SectionWrap>
    </Section>
  );
};
