import { createElement, type ElementType } from 'react';
import { Box, Button, Skeleton, Typography, type SxProps, type Theme } from '@mui/material';
import { Groups, WbSunny, BarChart, Shield, Refresh } from '@mui/icons-material';
import { Section, SectionWrap, SectionEyebrow } from '@/components/sections';
import { palette } from '@/utilities/themes';
import { useGetWhyChooseQuery } from '@/utilities/hooks/api';

/* =====================================================================
 * Icon Mapping
 * ===================================================================== */

const ICONS: Record<string, ElementType> = {
  groups: Groups,
  wb_sunny: WbSunny,
  bar_chart: BarChart,
  shield: Shield,
};

const DynamicIcon = ({ iconKey, sx }: { iconKey: string; sx?: SxProps<Theme> }) => {
  const Icon = ICONS[iconKey] || Groups;
  return createElement(Icon, { sx });
};

/* =====================================================================
 * Static Styles
 * ===================================================================== */

const HEADER_WRAP_SX: SxProps<Theme> = {
  mb: 6,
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
  gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
  gap: 3,
};

const CARD_SX: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: 3,
  bgcolor: palette.white,
  p: { xs: 3, md: 4 },
  borderRadius: '16px',
  border: `1px solid ${palette.line}`,
  position: 'relative',
  overflow: 'hidden',
  transition: 'all 0.35s cubic-bezier(0.2, 0.8, 0.2, 1)',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-6px)',
    boxShadow: '0 20px 40px -12px rgba(18,26,87,0.12)',
    borderColor: palette.orange,
    '& .icon-box': {
      bgcolor: palette.orange,
      color: palette.white,
      transform: 'scale(1.05) rotate(-5deg)',
    },
    '& .card-title': {
      color: palette.orange,
    },
  },
};

const ICON_BOX_SX: SxProps<Theme> = {
  display: 'grid',
  placeItems: 'center',
  width: 56,
  height: 56,
  borderRadius: '16px',
  bgcolor: palette.peach,
  color: palette.orange,
  flexShrink: 0,
  transition: 'all 0.35s cubic-bezier(0.2, 0.8, 0.2, 1)',
};

const TEXT_WRAP_SX: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  pt: 0.5,
};

const CARD_TITLE_SX: SxProps<Theme> = {
  fontSize: '1.15rem',
  fontWeight: 800,
  color: palette.navy,
  mb: 0.5,
  transition: 'color 0.3s ease',
};

const CARD_DESC_SX: SxProps<Theme> = {
  fontSize: '0.95rem',
  color: palette.muted,
  lineHeight: 1.5,
};

/* =====================================================================
 * Fallback Styles
 * ===================================================================== */

const FALLBACK_CARD_SX: SxProps<Theme> = {
  minHeight: 300,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  bgcolor: palette.white,
  border: `1px solid ${palette.line}`,
  borderLeft: `4px solid ${palette.orange}`,
  borderRadius: '16px',
  p: { xs: 4, md: 6 },
};

const FALLBACK_ICON_WRAP_SX: SxProps<Theme> = {
  width: 64,
  height: 64,
  display: 'grid',
  placeItems: 'center',
  borderRadius: '50%',
  bgcolor: palette.peach,
  color: palette.orange,
  mb: 2.5,
};

const FALLBACK_ICON_SX: SxProps<Theme> = {
  fontSize: 30,
};

const FALLBACK_TITLE_SX: SxProps<Theme> = {
  fontSize: '1.35rem',
  fontWeight: 800,
  color: palette.navy,
  mb: 1,
};

const FALLBACK_DESCRIPTION_SX: SxProps<Theme> = {
  maxWidth: '48ch',
  fontSize: '0.95rem',
  lineHeight: 1.7,
  color: palette.muted,
};

const FALLBACK_LABEL_SX: SxProps<Theme> = {
  mt: 2.5,
  fontSize: '0.7rem',
  fontWeight: 800,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: palette.orange,
};

/* =====================================================================
 * Loading State
 * ===================================================================== */

const LoadingState = () => (
  <>
    <Box sx={HEADER_WRAP_SX}>
      <Skeleton variant="text" width={190} height={24} />
      <Skeleton variant="text" width="55%" height={56} sx={{ mt: 1.5 }} />
    </Box>

    <Box sx={GRID_SX}>
      {Array.from({ length: 4 }).map((_, index) => (
        <Box
          key={index}
          sx={{
            ...CARD_SX,
            cursor: 'default',
            '&:hover': {
              transform: 'none',
              boxShadow: 'none',
              borderColor: palette.line,
            },
          }}
        >
          <Skeleton variant="rounded" width={56} height={56} />

          <Box sx={{ flex: 1 }}>
            <Skeleton variant="text" width="65%" height={30} />
            <Skeleton variant="text" width="100%" />
            <Skeleton variant="text" width="85%" />
          </Box>
        </Box>
      ))}
    </Box>
  </>
);

/* =====================================================================
 * Error State
 * ===================================================================== */

const ErrorState = ({ onRetry }: { onRetry: () => void }) => (
  <Box sx={FALLBACK_CARD_SX}>
    <Box sx={FALLBACK_ICON_WRAP_SX}>
      <Refresh sx={FALLBACK_ICON_SX} />
    </Box>

    <Typography component="h3" sx={FALLBACK_TITLE_SX}>
      Unable to load our values.
    </Typography>

    <Typography sx={FALLBACK_DESCRIPTION_SX}>
      We couldn't retrieve the information right now. Please try again in a moment.
    </Typography>

    <Button
      variant="outlined"
      startIcon={<Refresh />}
      onClick={onRetry}
      sx={{
        mt: 3,
        borderColor: palette.orange,
        color: palette.navy,
        fontWeight: 700,
        '&:hover': {
          borderColor: palette.orange,
          bgcolor: palette.peach,
        },
      }}
    >
      Try Again
    </Button>
  </Box>
);

/* =====================================================================
 * Empty State
 * ===================================================================== */

const EmptyState = () => (
  <Box sx={FALLBACK_CARD_SX}>
    <Box sx={FALLBACK_ICON_WRAP_SX}>
      <Groups sx={FALLBACK_ICON_SX} />
    </Box>

    <Typography component="h3" sx={FALLBACK_TITLE_SX}>
      Our values are coming soon.
    </Typography>

    <Typography sx={FALLBACK_DESCRIPTION_SX}>
      We're preparing more information about what makes Brisbane Logistics a trusted warehousing and
      logistics partner.
    </Typography>

    <Typography sx={FALLBACK_LABEL_SX}>Why Choose Brisbane Logistics</Typography>
  </Box>
);

/* =====================================================================
 * Component
 * ===================================================================== */

export const WhyChooseSection = () => {
  const { data: whyChooseData, isLoading, isError, refetch } = useGetWhyChooseQuery();

  const intro = whyChooseData?.intro;
  const values = whyChooseData?.values ?? [];

  return (
    <Section skipAlternate={false}>
      <SectionWrap>
        {isLoading ? (
          <LoadingState />
        ) : isError ? (
          <ErrorState onRetry={refetch} />
        ) : (
          <>
            {intro && (
              <Box sx={HEADER_WRAP_SX}>
                <SectionEyebrow>{intro.eyebrow}</SectionEyebrow>

                <Typography component="h2" sx={TITLE_SX}>
                  {intro.title}
                </Typography>
              </Box>
            )}

            {values.length > 0 ? (
              <Box sx={GRID_SX}>
                {values.map((value) => (
                  <Box key={value.id} sx={CARD_SX}>
                    <Box className="icon-box" sx={ICON_BOX_SX}>
                      <DynamicIcon iconKey={value.iconKey} sx={{ fontSize: 24 }} />
                    </Box>

                    <Box sx={TEXT_WRAP_SX}>
                      <Typography component="h3" className="card-title" sx={CARD_TITLE_SX}>
                        {value.title}
                      </Typography>

                      <Typography sx={CARD_DESC_SX}>{value.desc}</Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            ) : (
              <EmptyState />
            )}
          </>
        )}
      </SectionWrap>
    </Section>
  );
};
