
import { createElement, type ElementType } from 'react';
import {
  Box,
  Button,
  Skeleton,
  Typography,
  type SxProps,
  type Theme,
} from '@mui/material';
import {
  Inventory,
  Warehouse,
  LocalShipping,
  Outbox,
  Refresh,
} from '@mui/icons-material';
import { Section, SectionWrap, SectionEyebrow } from '@/components/sections';
import { palette } from '@/utilities/themes';
import { useGetWhatWeHandleQuery } from '@/utilities/hooks/api';

/* =====================================================================
 * Icon Mapping
 * ===================================================================== */

const ICONS: Record<string, ElementType> = {
  inventory: Inventory,
  warehouse: Warehouse,
  local_shipping: LocalShipping,
  outbox: Outbox,
};

const DynamicIcon = ({
  iconKey,
  sx,
}: {
  iconKey: string;
  sx?: SxProps<Theme>;
}) => {
  const Icon = ICONS[iconKey] || Inventory;
  return createElement(Icon, { sx });
};

/* =====================================================================
 * Static styles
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
  mb: 4,
};

const GRID_SX: SxProps<Theme> = {
  display: 'grid',
  gridTemplateColumns: {
    xs: '1fr',
    sm: 'repeat(2, 1fr)',
    lg: 'repeat(4, 1fr)',
  },
  gap: 3,
};

const CARD_SX: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  bgcolor: palette.white,
  p: 4,
  borderRadius: '20px',
  border: `1px solid ${palette.line}`,
  transition: 'all 0.35s cubic-bezier(0.2, 0.8, 0.2, 1)',
  cursor: 'pointer',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 24px 48px -12px rgba(18,26,87,0.15)',
    borderColor: palette.orange,
    '& .icon-box': {
      bgcolor: palette.orange,
      color: palette.white,
      transform: 'scale(1.1) rotate(-5deg)',
      boxShadow: '0 8px 16px -4px rgba(245, 130, 32, 0.4)',
    },
    '& .card-title': {
      color: palette.orange,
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
  transition: 'all 0.35s cubic-bezier(0.2, 0.8, 0.2, 1)',
};

const CARD_TITLE_SX: SxProps<Theme> = {
  fontSize: '1.15rem',
  fontWeight: 800,
  color: palette.navy,
  mb: 1,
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
  borderRadius: '50%',
  bgcolor: palette.peach,
  color: palette.orange,
  display: 'grid',
  placeItems: 'center',
  mb: 2.5,
};

const FALLBACK_TITLE_SX: SxProps<Theme> = {
  fontSize: '1.35rem',
  fontWeight: 800,
  color: palette.navy,
  mb: 1,
};

const FALLBACK_DESC_SX: SxProps<Theme> = {
  fontSize: '0.95rem',
  color: palette.muted,
  lineHeight: 1.6,
  maxWidth: 440,
  mb: 3,
};

const FALLBACK_LABEL_SX: SxProps<Theme> = {
  fontSize: '0.75rem',
  fontWeight: 800,
  color: palette.orange,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  mt: 2,
};

/* =====================================================================
 * Loading State
 * ===================================================================== */

const LoadingState = () => (
  <Box sx={GRID_SX}>
    {Array.from({ length: 4 }).map((_, index) => (
      <Box
        key={index}
        sx={{
          ...CARD_SX,
          cursor: 'default',
          minHeight: 230,
        }}
      >
        <Skeleton variant="rounded" width={56} height={56} sx={{ mb: 3 }} />
        <Skeleton variant="text" width="75%" height={32} />
        <Skeleton variant="text" width="100%" />
        <Skeleton variant="text" width="90%" />
      </Box>
    ))}
  </Box>
);

/* =====================================================================
 * Error State
 * ===================================================================== */

const ErrorState = ({ onRetry }: { onRetry: () => void }) => (
  <Box sx={FALLBACK_CARD_SX}>
    <Box sx={FALLBACK_ICON_WRAP_SX}>
      <Refresh sx={{ fontSize: 32 }} />
    </Box>

    <Typography component="h3" sx={FALLBACK_TITLE_SX}>
      Unable to load what we handle.
    </Typography>

    <Typography sx={FALLBACK_DESC_SX}>
      Something went wrong while retrieving our services. Please try again.
    </Typography>

    <Button
      variant="outlined"
      onClick={onRetry}
      startIcon={<Refresh />}
      sx={{
        color: palette.navy,
        borderColor: palette.line,
        fontWeight: 700,
        borderRadius: '10px',
        px: 3,
        '&:hover': {
          borderColor: palette.orange,
          bgcolor: palette.peach,
          color: palette.orange,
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
      <Inventory sx={{ fontSize: 32 }} />
    </Box>

    <Typography component="h3" sx={FALLBACK_TITLE_SX}>
      Our services are coming soon.
    </Typography>

    <Typography sx={FALLBACK_DESC_SX}>
      We are preparing information about the logistics and warehousing
      solutions we handle. Please check back soon.
    </Typography>

    <Typography sx={FALLBACK_LABEL_SX}>
      What We Handle
    </Typography>
  </Box>
);

/* =====================================================================
 * Component
 * ===================================================================== */

export const WhatWeHandleSection = () => {
  const {
    data: whatWeHandleData,
    isLoading,
    isError,
    refetch,
  } = useGetWhatWeHandleQuery();

  const items = whatWeHandleData?.items ?? [];

  return (
    <Section skipAlternate={false}>
      <SectionWrap>
        {isLoading ? (
          <LoadingState />
        ) : isError ? (
          <ErrorState onRetry={refetch} />
        ) : (
          <>
            {whatWeHandleData && (
              <Box sx={HEADER_WRAP_SX}>
                <SectionEyebrow>
                  {whatWeHandleData.eyebrow}
                </SectionEyebrow>

                <Typography component="h2" sx={TITLE_SX}>
                  {whatWeHandleData.title}
                </Typography>
              </Box>
            )}

            {items.length > 0 ? (
              <Box sx={GRID_SX}>
                {items.map((item) => (
                  <Box key={item.id} sx={CARD_SX}>
                    <Box className="icon-box" sx={ICON_BOX_SX}>
                      <DynamicIcon
                        iconKey={item.iconKey}
                        sx={{ fontSize: 24 }}
                      />
                    </Box>

                    <Typography
                      component="h3"
                      className="card-title"
                      sx={CARD_TITLE_SX}
                    >
                      {item.title}
                    </Typography>

                    <Typography sx={CARD_DESC_SX}>
                      {item.desc}
                    </Typography>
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
