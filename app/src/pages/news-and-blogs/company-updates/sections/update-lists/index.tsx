
import { useState } from 'react';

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
  Image as ImageIcon,
  Groups,
  LocalShipping,
  MenuBook,
  Refresh,
  CampaignOutlined,
} from '@mui/icons-material';

import { Link } from 'react-router';

import { Section, SectionWrap } from '@/components/sections';
import { palette, shadows } from '@/utilities/themes';

import {
  useGetCompanyUpdatesQuery,
  type ApiCompanyUpdate,
} from '@/utilities/hooks/api';

/* =====================================================================
 * Icon Mapping
 * ===================================================================== */

const ICONS = {
  groups: Groups,
  local_shipping: LocalShipping,
  menu_book: MenuBook,
};

const getIcon = (key: string) =>
  ICONS[key as keyof typeof ICONS] || Groups;

/* =====================================================================
 * Static styles
 * ===================================================================== */

const LIST_WRAPPER_SX: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  gap: 4,
};

const UPDATE_CARD_SX: SxProps<Theme> = {
  display: 'grid',
  gridTemplateColumns: {
    xs: '1fr',
    md: 'minmax(0, 1fr) minmax(0, 1.2fr)',
  },
  bgcolor: palette.white,
  borderRadius: '20px',
  overflow: 'hidden',
  border: `1px solid ${palette.line}`,
  textDecoration: 'none',
  transition: 'transform 0.3s, box-shadow 0.3s',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: shadows.base,
    '& .read-more': {
      color: palette.orange,
    },
    '& .arrow-icon': {
      transform: 'translateX(4px)',
    },
    '& .update-img': {
      transform: 'scale(1.25)',
    },
  },
};

const IMAGE_WRAP_SX: SxProps<Theme> = {
  position: 'relative',
  overflow: 'hidden',
  minHeight: { xs: 220, md: '100%' },
  bgcolor: palette.mist,
};

const IMAGE_SX: SxProps<Theme> = {
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  transition: 'transform 0.4s ease',
  transform: 'scale(1.15)',
};

const CONTENT_SX: SxProps<Theme> = {
  p: { xs: 3, md: 5 },
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
};

const CAT_ROW_SX: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'center',
  gap: 1.5,
  mb: 1.5,
};

const ICON_BOX_SX: SxProps<Theme> = {
  display: 'grid',
  placeItems: 'center',
  width: 32,
  height: 32,
  borderRadius: '8px',
  bgcolor: palette.peach,
  color: palette.orange,
};

const CAT_SX: SxProps<Theme> = {
  fontSize: '0.75rem',
  fontWeight: 800,
  color: palette.orange,
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

const TITLE_SX: SxProps<Theme> = {
  fontSize: 'clamp(1.3rem, 2vw, 1.6rem)',
  fontWeight: 700,
  color: palette.navy,
  mb: 1.5,
  lineHeight: 1.3,
};

const DESC_SX: SxProps<Theme> = {
  fontSize: '1rem',
  color: palette.muted,
  lineHeight: 1.6,
  mb: 3,
};

const READ_MORE_SX: SxProps<Theme> = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 1,
  fontWeight: 700,
  fontSize: '0.9rem',
  color: palette.navy,
  transition: 'color 0.2s',
};

const ARROW_SX: SxProps<Theme> = {
  fontSize: 18,
  color: palette.orange,
  transition: 'transform 0.2s',
};

/* =====================================================================
 * Image Fallback Styles
 * ===================================================================== */

const IMAGE_FALLBACK_WRAP_SX: SxProps<Theme> = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  background: `linear-gradient(135deg, ${palette.navySoft} 0%, ${palette.navy} 100%)`,
  color: palette.white,
};

const IMAGE_FALLBACK_ICON_SX: SxProps<Theme> = {
  fontSize: 48,
  opacity: 0.7,
  mb: 1,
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

const LOADING_CARD_SX: SxProps<Theme> = {
  ...UPDATE_CARD_SX,
  minHeight: { xs: 'auto', md: 300 },
  pointerEvents: 'none',
};

const LOADING_IMAGE_SX: SxProps<Theme> = {
  height: { xs: 220, md: '100%' },
  minHeight: 220,
  bgcolor: palette.mist,
};

const LOADING_CONTENT_SX: SxProps<Theme> = {
  p: { xs: 3, md: 5 },
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: 1,
};

/* =====================================================================
 * Sub-components
 * ===================================================================== */

const SafeImage = ({
  src,
  alt,
  className,
  sx,
}: {
  src?: string | null;
  alt: string;
  className?: string;
  sx?: SxProps<Theme>;
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          ...IMAGE_FALLBACK_WRAP_SX,
        }}
      >
        <ImageIcon sx={IMAGE_FALLBACK_ICON_SX} />

        <Typography
          sx={{
            fontSize: '0.75rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            opacity: 0.8,
          }}
        >
          No Image
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      component="img"
      className={className}
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      sx={sx}
    />
  );
};

/* =====================================================================
 * Loading State
 * ===================================================================== */

const CompanyUpdatesLoading = () => (
  <Box sx={LOADING_CARD_SX}>
    <Box sx={LOADING_IMAGE_SX}>
      <Skeleton
        variant="rectangular"
        width="100%"
        height="100%"
        sx={{ minHeight: 220 }}
      />
    </Box>

    <Box sx={LOADING_CONTENT_SX}>
      <Skeleton variant="text" width={150} height={24} />

      <Skeleton variant="text" width="90%" height={38} />

      <Skeleton variant="text" width="75%" height={38} />

      <Skeleton variant="text" width="100%" height={24} />

      <Skeleton variant="text" width="85%" height={24} />

      <Skeleton
        variant="text"
        width={120}
        height={28}
        sx={{ mt: 2 }}
      />
    </Box>
  </Box>
);

/* =====================================================================
 * Component
 * ===================================================================== */

export const CompanyUpdatesSection = () => {
  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useGetCompanyUpdatesQuery();

  const updates: ApiCompanyUpdate[] = data?.updates ?? [];

  return (
    <Section skipAlternate={false}>
      <SectionWrap>

        {/* Loading State */}

        {isLoading && (
          <Box sx={LIST_WRAPPER_SX}>
            <CompanyUpdatesLoading />
          </Box>
        )}

        {/* Error State */}

        {!isLoading && isError && (
          <Box sx={FALLBACK_CARD_SX}>
            <Box sx={FALLBACK_ICON_SX}>
              <Refresh sx={{ fontSize: 34 }} />
            </Box>

            <Typography component="h3" sx={FALLBACK_TITLE_SX}>
              Unable to load company updates.
            </Typography>

            <Typography sx={FALLBACK_DESCRIPTION_SX}>
              We couldn't retrieve the latest company news and
              announcements right now. Please try again.
            </Typography>

            <Button
              variant="outlined"
              color="primary"
              startIcon={<Refresh />}
              onClick={() => refetch()}
              sx={{
                mt: 1,
                textTransform: 'none',
                fontWeight: 700,
              }}
            >
              Try Again
            </Button>
          </Box>
        )}

        {/* Empty State */}

        {!isLoading && !isError && updates.length === 0 && (
          <Box sx={FALLBACK_CARD_SX}>
            <Box sx={FALLBACK_ICON_SX}>
              <CampaignOutlined sx={{ fontSize: 36 }} />
            </Box>

            <Typography component="h3" sx={FALLBACK_TITLE_SX}>
              Company updates are coming soon.
            </Typography>

            <Typography sx={FALLBACK_DESCRIPTION_SX}>
              We're preparing the latest company news,
              announcements, and updates to share with you.
            </Typography>

            <Typography sx={FALLBACK_LABEL_SX}>
              Company Updates
            </Typography>
          </Box>
        )}

        {/* Company Updates List */}

        {!isLoading && !isError && updates.length > 0 && (
          <Box sx={LIST_WRAPPER_SX}>
            {updates.map((update) => {
              const Icon = getIcon(update.iconKey);

              return (
                <Box
                  key={update.id}
                  component={Link}
                  to={update.linkPath}
                  sx={UPDATE_CARD_SX}
                >
                  {/* Image Column */}

                  <Box sx={IMAGE_WRAP_SX}>
                    <SafeImage
                      key={`${update.id}-${update.image ?? ''}`}
                      src={update.image}
                      alt={update.title}
                      className="update-img"
                      sx={IMAGE_SX}
                    />
                  </Box>

                  {/* Content Column */}

                  <Box sx={CONTENT_SX}>
                    <Box sx={CAT_ROW_SX}>
                      <Box sx={ICON_BOX_SX}>
                        <Icon sx={{ fontSize: 18 }} />
                      </Box>

                      <Typography sx={CAT_SX}>
                        Company update · {update.category}
                      </Typography>
                    </Box>

                    <Typography component="h3" sx={TITLE_SX}>
                      {update.title}
                    </Typography>

                    <Typography sx={DESC_SX}>
                      {update.desc}
                    </Typography>

                    <Box className="read-more" sx={READ_MORE_SX}>
                      {update.linkLabel}

                      <ArrowForward
                        className="arrow-icon"
                        sx={ARROW_SX}
                      />
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Box>
        )}

      </SectionWrap>
    </Section>
  );
};
