import { createElement, type ElementType } from 'react';

import { Box, Button, Skeleton, Typography, type SxProps, type Theme } from '@mui/material';

import { Agriculture, BarChart, Flag, MessageOutlined, Refresh } from '@mui/icons-material';

import { Section, SectionWrap, SectionEyebrow } from '@/components/sections';
import { palette } from '@/utilities/themes';
import { useGetKeyMomentsQuery } from '@/utilities/hooks/api';

/* =====================================================================
 * Icon Mapping
 * ===================================================================== */

const ICONS: Record<string, ElementType> = {
  agriculture: Agriculture,
  bar_chart: BarChart,
  flag: Flag,
};

const DynamicIcon = ({ iconKey, sx }: { iconKey: string; sx?: SxProps<Theme> }) => {
  const Icon = ICONS[iconKey] || Flag;

  return createElement(Icon, { sx });
};

/* =====================================================================
 * Static Styles
 * ===================================================================== */

const HEADER_WRAP_SX: SxProps<Theme> = {
  mb: 8,
  textAlign: 'center',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
};

const TITLE_SX: SxProps<Theme> = {
  fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
  fontWeight: 800,
  color: palette.navy,
  lineHeight: 1.1,
  mt: 1.5,
  mb: 1.5,
  letterSpacing: '-0.02em',
};

const SUBTITLE_SX: SxProps<Theme> = {
  fontSize: '1.1rem',
  color: palette.muted,
  lineHeight: 1.6,
  maxWidth: '60ch',
};

const TIMELINE_WRAP_SX: SxProps<Theme> = {
  position: 'relative',
  display: 'flex',
  flexDirection: { xs: 'column', md: 'row' },
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: { xs: 6, md: 0 },
  maxWidth: '900px',
  mx: 'auto',
  width: '100%',

  // Desktop Dashed Line
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 32,
    left: 'calc(16.666% + 32px)',
    right: 'calc(16.666% + 32px)',
    height: 2,
    backgroundImage: `linear-gradient(90deg, ${palette.orange} 50%, transparent 50%)`,
    backgroundSize: '12px 2px',
    backgroundRepeat: 'repeat-x',
    zIndex: 0,
    display: { xs: 'none', md: 'block' },
  },

  // Mobile Dashed Line
  '@media (max-width: 899px)': {
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 64,
      bottom: 64,
      left: 32,
      width: 2,
      backgroundImage: `linear-gradient(0deg, ${palette.orange} 50%, transparent 50%)`,
      backgroundSize: '2px 12px',
      backgroundRepeat: 'repeat-y',
      zIndex: 0,
    },
  },
};

const MOMENT_ITEM_SX: SxProps<Theme> = {
  position: 'relative',
  zIndex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: { xs: 'flex-start', md: 'center' },
  textAlign: { xs: 'left', md: 'center' },
  flex: 1,
};

const ICON_CIRCLE_SX: SxProps<Theme> = {
  width: 64,
  height: 64,
  borderRadius: '50%',
  border: `2px solid ${palette.orange}`,
  bgcolor: palette.white,
  color: palette.orange,
  display: 'grid',
  placeItems: 'center',
  mb: 3,
  boxShadow: '0 4px 12px -4px rgba(245, 130, 32, 0.2)',
  position: 'relative',
  zIndex: 2,
};

const MOMENT_TITLE_SX: SxProps<Theme> = {
  fontSize: '1.15rem',
  fontWeight: 800,
  color: palette.navy,
  mb: 1.5,
};

const MOMENT_BADGE_SX: SxProps<Theme> = {
  display: 'inline-flex',
  alignItems: 'center',
  bgcolor: palette.peach,
  color: palette.navy,
  border: `1px dashed ${palette.orange2}`,
  px: 1.5,
  py: 0.5,
  borderRadius: '999px',
  fontSize: '0.7rem',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

/* =====================================================================
 * Loading & Content Fallback Styles
 * ===================================================================== */

const FALLBACK_CARD_SX: SxProps<Theme> = {
  position: 'relative',
  bgcolor: palette.white,
  border: `1px solid ${palette.line}`,
  borderLeft: `4px solid ${palette.orange}`,
  borderRadius: '16px',
  p: { xs: 4, md: 6 },
  boxShadow: '0 20px 40px -20px rgba(18,26,87,0.08)',
  overflow: 'hidden',
  minHeight: 300,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  gap: 2,
};

const FALLBACK_ICON_SX: SxProps<Theme> = {
  width: 68,
  height: 68,
  borderRadius: '50%',
  bgcolor: palette.mist,
  color: palette.navy,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  mb: 1,
};

const FALLBACK_TITLE_SX: SxProps<Theme> = {
  fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)',
  fontWeight: 800,
  color: palette.navy,
};

const FALLBACK_DESCRIPTION_SX: SxProps<Theme> = {
  color: palette.muted,
  fontSize: '1rem',
  lineHeight: 1.7,
  maxWidth: 480,
};

const FALLBACK_LABEL_SX: SxProps<Theme> = {
  mt: 1,
  color: palette.muted,
  fontSize: '0.8rem',
  fontWeight: 700,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
};

/* =====================================================================
 * Loading State
 * ===================================================================== */

const KeyMomentsLoading = () => (
  <>
    <Box sx={HEADER_WRAP_SX}>
      <Skeleton variant="text" width={130} height={24} />

      <Skeleton variant="text" width="min(420px, 85%)" height={58} sx={{ mt: 1 }} />

      <Skeleton variant="text" width="min(520px, 90%)" height={30} />

      <Skeleton variant="text" width="min(380px, 75%)" height={30} />
    </Box>

    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        justifyContent: 'space-between',
        gap: { xs: 5, md: 3 },
        maxWidth: '900px',
        mx: 'auto',
        width: '100%',
      }}
    >
      {[1, 2, 3].map((item) => (
        <Box
          key={item}
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: { xs: 'flex-start', md: 'center' },
            textAlign: { xs: 'left', md: 'center' },
          }}
        >
          <Skeleton variant="circular" width={64} height={64} sx={{ mb: 3 }} />

          <Skeleton variant="text" width={140} height={30} />

          <Skeleton variant="rounded" width={110} height={26} sx={{ mt: 1 }} />
        </Box>
      ))}
    </Box>
  </>
);

/* =====================================================================
 * Error Fallback
 * ===================================================================== */

const KeyMomentsError = ({ onRetry }: { onRetry: () => void }) => (
  <Box sx={FALLBACK_CARD_SX}>
    <Box sx={FALLBACK_ICON_SX}>
      <Refresh sx={{ fontSize: 34 }} />
    </Box>

    <Typography component="h3" sx={FALLBACK_TITLE_SX}>
      Unable to load key moments.
    </Typography>

    <Typography sx={FALLBACK_DESCRIPTION_SX}>
      We couldn't retrieve our business milestones right now. Please try again.
    </Typography>

    <Button
      variant="outlined"
      color="primary"
      startIcon={<Refresh />}
      onClick={onRetry}
      sx={{
        mt: 1,
        textTransform: 'none',
        fontWeight: 700,
      }}
    >
      Try Again
    </Button>
  </Box>
);

/* =====================================================================
 * Empty Fallback
 * ===================================================================== */

const KeyMomentsEmpty = () => (
  <Box sx={FALLBACK_CARD_SX}>
    <Box sx={FALLBACK_ICON_SX}>
      <MessageOutlined sx={{ fontSize: 36 }} />
    </Box>

    <Typography component="h3" sx={FALLBACK_TITLE_SX}>
      Our story is still unfolding.
    </Typography>

    <Typography sx={FALLBACK_DESCRIPTION_SX}>
      Our key milestones will be shared here soon. Please check back to discover more about our
      journey.
    </Typography>

    <Typography sx={FALLBACK_LABEL_SX}>Key Moments</Typography>
  </Box>
);

/* =====================================================================
 * Component
 * ===================================================================== */

export const KeyMomentsSection = () => {
  const { data: keyMomentsData, isLoading, isError, refetch } = useGetKeyMomentsQuery();

  const intro = keyMomentsData?.intro;
  const moments = keyMomentsData?.moments ?? [];

  return (
    <Section skipAlternate={false}>
      <SectionWrap>
        {/* Loading State */}

        {isLoading && <KeyMomentsLoading />}

        {/* Error State */}

        {!isLoading && isError && <KeyMomentsError onRetry={() => refetch()} />}

        {/* Empty State */}

        {!isLoading && !isError && moments.length === 0 && (
          <>
            {intro && (
              <Box sx={HEADER_WRAP_SX}>
                <SectionEyebrow>{intro.eyebrow}</SectionEyebrow>

                <Typography component="h2" sx={TITLE_SX}>
                  {intro.title}
                </Typography>

                <Typography sx={SUBTITLE_SX}>{intro.subtitle}</Typography>
              </Box>
            )}

            <KeyMomentsEmpty />
          </>
        )}

        {/* Timeline */}

        {!isLoading && !isError && moments.length > 0 && (
          <>
            {intro && (
              <Box sx={HEADER_WRAP_SX}>
                <SectionEyebrow>{intro.eyebrow}</SectionEyebrow>

                <Typography component="h2" sx={TITLE_SX}>
                  {intro.title}
                </Typography>

                <Typography sx={SUBTITLE_SX}>{intro.subtitle}</Typography>
              </Box>
            )}

            <Box sx={TIMELINE_WRAP_SX}>
              {moments.map((moment) => (
                <Box key={moment.id} sx={MOMENT_ITEM_SX}>
                  <Box sx={ICON_CIRCLE_SX}>
                    <DynamicIcon iconKey={moment.iconKey} sx={{ fontSize: 28 }} />
                  </Box>

                  <Typography component="h3" sx={MOMENT_TITLE_SX}>
                    {moment.title}
                  </Typography>

                  <Box sx={MOMENT_BADGE_SX}>{moment.badge}</Box>
                </Box>
              ))}
            </Box>
          </>
        )}
      </SectionWrap>
    </Section>
  );
};
