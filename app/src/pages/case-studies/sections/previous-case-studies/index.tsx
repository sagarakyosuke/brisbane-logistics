import { useState, type ElementType } from 'react';

import { Box, Typography, CircularProgress, type SxProps, type Theme } from '@mui/material';

import {
  ArrowForward,
  Inventory,
  Warehouse,
  ShoppingCart,
  Image as ImageIcon,
} from '@mui/icons-material';

import { Link } from 'react-router';

import { Section, SectionHeader, SectionWrap } from '@/components/sections';

import { palette } from '@/utilities/themes';
import { useGetPreviousCaseStudiesQuery } from '@/utilities/hooks/api';

import type { ApiPreviousCaseStudy } from '@/utilities/data/case-studies/case-studies';

/* =====================================================================
 * Icon Mapping
 * ===================================================================== */

const ICONS: Record<string, ElementType> = {
  inventory: Inventory,
  warehouse: Warehouse,
  shopping_cart: ShoppingCart,
};

const getIcon = (key: string): ElementType => ICONS[key] || Inventory;

/* =====================================================================
 * Static Styles
 * ===================================================================== */

const GRID_SX: SxProps<Theme> = {
  display: 'grid',
  gridTemplateColumns: {
    xs: '1fr',
    md: 'repeat(3, 1fr)',
  },
  gap: 4,
  mb: 6,
};

const CARD_SX: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  bgcolor: palette.white,
  border: `1px solid ${palette.line}`,
  borderRadius: '16px',
  overflow: 'hidden',
  textDecoration: 'none',
  transition: 'all 0.3s ease',

  '&:hover': {
    transform: 'translateY(-6px)',
    boxShadow: 'var(--shadow)',
    borderColor: 'transparent',
  },
};

const BANNER_CONTAINER_SX: SxProps<Theme> = {
  height: 180,
  bgcolor: palette.navy,
  display: 'grid',
  placeItems: 'center',
  position: 'relative',
  overflow: 'hidden',
};

const ICON_BANNER_SX: SxProps<Theme> = {
  ...BANNER_CONTAINER_SX,

  '&::before': {
    content: '""',
    position: 'absolute',
    inset: 0,
    opacity: 0.15,
    background: `repeating-linear-gradient(
      45deg,
      transparent,
      transparent 20px,
      ${palette.white} 20px,
      ${palette.white} 40px
    )`,
  },
};

const BANNER_ICON_SX: SxProps<Theme> = {
  fontSize: 48,
  color: palette.orange,
  position: 'relative',
  zIndex: 1,
};

const BANNER_IMAGE_SX: SxProps<Theme> = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  display: 'block',
};

const CONTENT_SX: SxProps<Theme> = {
  p: 3,
  display: 'flex',
  flexDirection: 'column',
  flexGrow: 1,
};

const CATEGORY_SX: SxProps<Theme> = {
  fontSize: '0.75rem',
  fontWeight: 800,
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: palette.orange,
  mb: 1,
};

const TITLE_SX: SxProps<Theme> = {
  fontSize: '1.15rem',
  fontWeight: 800,
  color: palette.navy,
  mb: 1,
};

const DESC_SX: SxProps<Theme> = {
  fontSize: '0.95rem',
  color: palette.muted,
  lineHeight: 1.5,
  mb: 3,
  flexGrow: 1,
};

const STATUS_BADGE_SX: SxProps<Theme> = {
  display: 'inline-flex',
  alignSelf: 'flex-start',
  px: 1.5,
  py: 0.5,
  borderRadius: '999px',
  border: `1px dashed ${palette.orange}`,
  color: palette.orange,
  fontSize: '0.7rem',
  fontWeight: 700,
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
};

const BOTTOM_LINK_WRAPPER_SX: SxProps<Theme> = {
  display: 'flex',
  justifyContent: 'flex-start',
  mt: 2,
};

const ARROW_LINK_SX: SxProps<Theme> = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 1,
  fontWeight: 700,
  fontSize: '1rem',
  color: palette.navy,
  textDecoration: 'none',
  borderBottom: `2px solid ${palette.orange}`,
  pb: 0.5,
  transition: 'opacity 0.2s',

  '&:hover': {
    opacity: 0.7,
  },

  '&:hover .arrow': {
    transform: 'translateX(4px)',
  },
};

const ARROW_ICON_SX: SxProps<Theme> = {
  fontSize: 20,
  color: palette.orange,
  transition: 'transform 0.25s ease',
};

/* =====================================================================
 * Status Styles
 * ===================================================================== */

const STATUS_CARD_SX: SxProps<Theme> = {
  position: 'relative',
  overflow: 'hidden',
  minHeight: 280,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  px: { xs: 3, md: 6 },
  py: { xs: 5, md: 7 },
  borderRadius: '20px',
  border: `1px solid ${palette.line}`,
  background: `linear-gradient(135deg, ${palette.white} 0%, #f4f7fb 100%)`,
  boxShadow: '0 12px 40px rgba(18, 26, 87, 0.06)',

  '&::before': {
    content: '""',
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: '50%',
    top: -130,
    right: -70,
    background: 'rgba(245, 130, 32, 0.07)',
  },

  '&::after': {
    content: '""',
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: '50%',
    bottom: -110,
    left: -60,
    background: 'rgba(55, 89, 138, 0.06)',
  },
};

const STATUS_CONTENT_SX: SxProps<Theme> = {
  position: 'relative',
  zIndex: 1,
  maxWidth: 560,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
};

const STATUS_ICON_WRAP_SX: SxProps<Theme> = {
  width: 76,
  height: 76,
  mb: 3,
  borderRadius: '24px',
  display: 'grid',
  placeItems: 'center',
  bgcolor: 'rgba(245, 130, 32, 0.12)',
  border: '1px solid rgba(245, 130, 32, 0.2)',
};

const STATUS_ICON_SX: SxProps<Theme> = {
  fontSize: 36,
  color: palette.orange,
};

const STATUS_EYEBROW_SX: SxProps<Theme> = {
  mb: 1,
  fontSize: '0.72rem',
  fontWeight: 800,
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: palette.orange,
};

const STATUS_TITLE_SX: SxProps<Theme> = {
  mb: 1.5,
  fontSize: {
    xs: '1.45rem',
    md: '1.85rem',
  },
  lineHeight: 1.25,
  fontWeight: 800,
  color: palette.navy,
};

const STATUS_DESCRIPTION_SX: SxProps<Theme> = {
  maxWidth: 480,
  fontSize: '0.98rem',
  lineHeight: 1.7,
  color: palette.muted,
};

/* =====================================================================
 * Sub-components
 * ===================================================================== */

const CaseStudyBanner = ({
  image,
  icon: Icon,
  alt,
}: {
  image: string | null;
  icon: ElementType;
  alt: string;
}) => {
  const [hasError, setHasError] = useState(false);

  if (!image || hasError) {
    return (
      <Box sx={ICON_BANNER_SX}>
        <Icon sx={BANNER_ICON_SX} />
      </Box>
    );
  }

  return (
    <Box sx={BANNER_CONTAINER_SX}>
      <Box
        component="img"
        src={image}
        alt={alt}
        onError={() => setHasError(true)}
        sx={BANNER_IMAGE_SX}
      />
    </Box>
  );
};

const SectionStatus = ({
  loading = false,
  error = false,
}: {
  loading?: boolean;
  error?: boolean;
}) => {
  const title = loading
    ? 'Discovering our previous work'
    : error
      ? 'Something went wrong'
      : 'More stories are on their way';

  const description = loading
    ? 'Please wait while we gather more of our client success stories.'
    : error
      ? 'We could not load our previous case studies right now. Please try again later.'
      : 'We are preparing more client stories to share how we help businesses move forward.';

  return (
    <Box sx={STATUS_CARD_SX}>
      <Box sx={STATUS_CONTENT_SX}>
        <Box sx={STATUS_ICON_WRAP_SX}>
          {loading ? (
            <CircularProgress size={34} thickness={4} sx={{ color: palette.orange }} />
          ) : (
            <ImageIcon sx={STATUS_ICON_SX} />
          )}
        </Box>

        <Typography sx={STATUS_EYEBROW_SX}>Brisbane Logistics</Typography>

        <Typography sx={STATUS_TITLE_SX}>{title}</Typography>

        <Typography sx={STATUS_DESCRIPTION_SX}>{description}</Typography>
      </Box>
    </Box>
  );
};

/* =====================================================================
 * PreviousCaseStudiesSection
 * ===================================================================== */

export const PreviousCaseStudiesSection = () => {
  const { data, isLoading, isError } = useGetPreviousCaseStudiesQuery();

  const previousStudies: ApiPreviousCaseStudy[] = data?.previous ?? [];

  return (
    <Section>
      <SectionWrap>
        <SectionHeader
          eyebrow="Previous Case Studies"
          title="More ways we've helped clients."
          lead="Earlier client stories move here each time a new case study is published."
        />

        {isLoading && previousStudies.length === 0 ? (
          <SectionStatus loading />
        ) : isError && previousStudies.length === 0 ? (
          <SectionStatus error />
        ) : previousStudies.length === 0 ? (
          <SectionStatus />
        ) : (
          <>
            <Box sx={GRID_SX}>
              {previousStudies.map((study) => {
                const isClickable = study.path !== '#';
                const CardWrapper = isClickable ? Link : 'div';
                const linkProps = isClickable ? { to: study.path } : {};

                const Icon = getIcon(study.iconKey);

                return (
                  <Box
                    key={study.id}
                    component={CardWrapper}
                    {...linkProps}
                    sx={{
                      ...CARD_SX,
                      cursor: isClickable ? 'pointer' : 'default',
                    }}
                  >
                    <CaseStudyBanner image={study.image} icon={Icon} alt={study.title} />

                    <Box sx={CONTENT_SX}>
                      <Typography sx={CATEGORY_SX}>{study.category}</Typography>

                      <Typography sx={TITLE_SX}>{study.title}</Typography>

                      <Typography sx={DESC_SX}>{study.description}</Typography>

                      {!study.image?.trim() && <Box sx={STATUS_BADGE_SX}>{study.status}</Box>}
                    </Box>
                  </Box>
                );
              })}
            </Box>

            <Box sx={BOTTOM_LINK_WRAPPER_SX}>
              <Box component={Link} to="/case-studies/testimonials" sx={ARROW_LINK_SX}>
                What our clients appreciate
                <ArrowForward className="arrow" sx={ARROW_ICON_SX} />
              </Box>
            </Box>
          </>
        )}
      </SectionWrap>
    </Section>
  );
};
