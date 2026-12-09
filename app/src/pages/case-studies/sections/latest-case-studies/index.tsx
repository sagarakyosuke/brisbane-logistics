import { useState, useEffect, useCallback, useMemo, createElement, type ElementType } from 'react';

import {
  Box,
  Typography,
  IconButton,
  CircularProgress,
  type SxProps,
  type Theme,
} from '@mui/material';

import {
  ArrowForward,
  ChevronLeft,
  ChevronRight,
  Close,
  Image as ImageIcon,
  Description,
  LightMode,
  CheckCircle,
} from '@mui/icons-material';

import { useNavigate } from 'react-router';

import type { ApiCaseStudy } from '@/utilities/data/case-studies/case-studies';

import Fallback from '@/reusables/fallback';
import { useFallback } from '@/reusables/fallback/use-fallback';
import { AppButton } from '@/components/buttons';
import { Section, SectionWrap } from '@/components/sections';
import { Modal } from '@/components/dialogs/modals';
import { palette } from '@/utilities/themes';
import { useGetLatestCaseStudiesQuery } from '@/utilities/hooks/api';

// -----------------------------------------------------------------------------
// Icons
// -----------------------------------------------------------------------------

const ICONS: Record<string, ElementType> = {
  description: Description,
  light_mode: LightMode,
  check_circle: CheckCircle,
};

const getIcon = (key: string | undefined | null) => {
  if (!key) return ImageIcon;

  return ICONS[key] || ImageIcon;
};

// -----------------------------------------------------------------------------
// Styles
// -----------------------------------------------------------------------------

const CARD_SX: SxProps<Theme> = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', lg: '1fr 1.1fr' },
  gap: { xs: 6, lg: 10 },
  alignItems: 'center',
  bgcolor: palette.white,
  borderRadius: '24px',
  p: { xs: 3, md: 5, lg: 6 },
  boxShadow: '0 24px 64px -12px rgba(18,26,87,0.08)',
  border: `1px solid ${palette.line}`,
  mx: 'auto',
  maxWidth: 1200,
};

// -----------------------------------------------------------------------------
// Status Fallback Styles
// -----------------------------------------------------------------------------

const STATUS_CARD_SX: SxProps<Theme> = {
  position: 'relative',
  display: 'block',
  minHeight: { xs: 360, md: 420 },
  overflow: 'hidden',
  isolation: 'isolate',
  background: `
    radial-gradient(circle at 90% 10%, rgba(245,130,32,0.09), transparent 30%),
    linear-gradient(135deg, #ffffff 0%, #f7f9fc 100%)
  `,
  border: `1px solid ${palette.line}`,
  boxShadow: '0 24px 64px -20px rgba(18,26,87,0.12)',
  '&::before': {
    content: '""',
    position: 'absolute',
    width: { xs: 220, md: 340 },
    height: { xs: 220, md: 340 },
    borderRadius: '50%',
    border: '1px solid rgba(54,87,128,0.08)',
    top: { xs: -100, md: -160 },
    right: { xs: -100, md: -120 },
    zIndex: -1,
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    width: { xs: 150, md: 230 },
    height: { xs: 150, md: 230 },
    borderRadius: '50%',
    background: 'rgba(245,130,32,0.045)',
    bottom: { xs: -90, md: -130 },
    left: { xs: -60, md: -90 },
    zIndex: -1,
  },
};

const STATUS_CONTENT_SX: SxProps<Theme> = {
  position: 'relative',
  zIndex: 1,
  minHeight: { xs: 360, md: 420 },
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  px: { xs: 2, sm: 4, md: 8 },
  py: 5,
};

const STATUS_ICON_WRAP_SX: SxProps<Theme> = {
  position: 'relative',
  display: 'grid',
  placeItems: 'center',
  width: 88,
  height: 88,
  borderRadius: '26px',
  bgcolor: 'rgba(245,130,32,0.09)',
  border: '1px solid rgba(245,130,32,0.16)',
  color: palette.orange,
  mb: 3.5,
  '&::after': {
    content: '""',
    position: 'absolute',
    inset: -9,
    borderRadius: '32px',
    border: '1px solid rgba(245,130,32,0.08)',
  },
};

const STATUS_ICON_SX: SxProps<Theme> = {
  fontSize: 40,
};

const STATUS_EYEBROW_SX: SxProps<Theme> = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 1,
  color: palette.orange,
  fontSize: '0.72rem',
  fontWeight: 800,
  letterSpacing: '0.13em',
  textTransform: 'uppercase',
  mb: 1.5,
};

const STATUS_TITLE_SX: SxProps<Theme> = {
  maxWidth: 620,
  fontSize: 'clamp(1.65rem, 3.5vw, 2.5rem)',
  fontWeight: 800,
  color: palette.navy,
  letterSpacing: '-0.045em',
  lineHeight: 1.15,
  mb: 2,
};

const STATUS_DESCRIPTION_SX: SxProps<Theme> = {
  maxWidth: 490,
  fontSize: { xs: '0.9rem', md: '1rem' },
  color: palette.muted,
  lineHeight: 1.8,
};

// -----------------------------------------------------------------------------
// Case Study Image Styles
// -----------------------------------------------------------------------------

const IMAGE_GRID_SX: SxProps<Theme> = {
  display: 'grid',
  gridTemplateColumns: '1.2fr 1fr',
  gridTemplateRows: '1fr 1fr',
  gap: '16px',
  aspectRatio: '1.2 / 1',
};

const IMAGE_BOX_SX = (isMain: boolean): SxProps<Theme> => ({
  borderRadius: '16px',
  overflow: 'hidden',
  gridRow: isMain ? '1 / 3' : 'auto',
  bgcolor: palette.mist,
  cursor: 'pointer',
  border: 'none',
  padding: 0,
  display: 'block',
  width: '100%',
  '& img': {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    transition: 'transform 0.4s ease',
  },
  '&:hover img': {
    transform: 'scale(1.05)',
  },
});

const FALLBACK_BOX_SX: SxProps<Theme> = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  bgcolor: palette.mist,
  color: palette.muted,
  gap: 1.5,
  p: 2,
  textAlign: 'center',
  border: `1px dashed ${palette.line}`,
};

const CONTENT_COLUMN_SX: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
};

const TAG_SX: SxProps<Theme> = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 1,
  bgcolor: palette.orange,
  color: palette.white,
  fontWeight: 800,
  fontSize: '0.75rem',
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
  px: 2,
  py: 1,
  borderRadius: '999px',
  mb: 3,
};

const TITLE_SX: SxProps<Theme> = {
  fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
  fontWeight: 800,
  color: palette.navy,
  lineHeight: 1.1,
  mb: 2,
};

const DESCRIPTION_SX: SxProps<Theme> = {
  fontSize: '1.05rem',
  color: palette.muted,
  lineHeight: 1.6,
  mb: 4,
};

const POINTS_LIST_SX: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  gap: 3,
  mb: 5,
  width: '100%',
};

const POINT_ROW_SX: SxProps<Theme> = {
  display: 'grid',
  gridTemplateColumns: 'auto 1fr',
  gap: 2,
  alignItems: 'flex-start',
};

const POINT_ICON_BOX_SX: SxProps<Theme> = {
  display: 'grid',
  placeItems: 'center',
  width: 40,
  height: 40,
  borderRadius: '10px',
  bgcolor: palette.peach,
  color: palette.orange,
  flexShrink: 0,
};

const POINT_LABEL_SX: SxProps<Theme> = {
  fontWeight: 800,
  fontSize: '0.8rem',
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
  color: palette.orange,
  mb: 0.5,
};

const POINT_DESC_SX: SxProps<Theme> = {
  fontSize: '1rem',
  color: palette.muted,
  lineHeight: 1.5,
};

// -----------------------------------------------------------------------------
// Lightbox Styles
// -----------------------------------------------------------------------------

const LIGHTBOX_WRAPPER_SX: SxProps<Theme> = {
  position: 'relative',
  width: '100%',
  height: '80vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  bgcolor: '#000',
  borderRadius: '16px',
  overflow: 'hidden',
};

const LIGHTBOX_IMAGE_SX = (isActive: boolean): SxProps<Theme> => ({
  position: 'absolute',
  maxWidth: '100%',
  maxHeight: '100%',
  objectFit: 'contain',
  opacity: isActive ? 1 : 0,
  transition: 'opacity 0.4s ease',
  pointerEvents: isActive ? 'auto' : 'none',
});

const NAV_BUTTON_SX: SxProps<Theme> = {
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  width: 56,
  height: 56,
  bgcolor: 'rgba(255,255,255,0.1)',
  color: 'white',
  backdropFilter: 'blur(8px)',
  border: '1px solid rgba(255,255,255,0.2)',
  zIndex: 10,
  '&:hover': {
    bgcolor: 'rgba(255,255,255,0.25)',
  },
};

const CLOSE_BUTTON_SX: SxProps<Theme> = {
  position: 'absolute',
  top: 24,
  right: 24,
  width: 48,
  height: 48,
  bgcolor: 'rgba(255,255,255,0.1)',
  color: 'white',
  backdropFilter: 'blur(8px)',
  border: '1px solid rgba(255,255,255,0.2)',
  zIndex: 10,
  '&:hover': {
    bgcolor: 'rgba(255,255,255,0.25)',
  },
};

const COUNTER_SX: SxProps<Theme> = {
  position: 'absolute',
  bottom: 24,
  left: '50%',
  transform: 'translateX(-50%)',
  bgcolor: 'rgba(0,0,0,0.6)',
  color: 'white',
  backdropFilter: 'blur(8px)',
  px: 2,
  py: 0.5,
  borderRadius: '999px',
  fontWeight: 700,
  fontSize: '0.85rem',
  letterSpacing: '0.05em',
  zIndex: 10,
};

// -----------------------------------------------------------------------------
// Safe Image
// -----------------------------------------------------------------------------

const SafeImage = ({ src, alt, sx }: { src?: string | null; alt: string; sx?: SxProps<Theme> }) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <Box sx={FALLBACK_BOX_SX}>
        <ImageIcon sx={{ fontSize: 32, opacity: 0.4 }} />

        <Typography
          sx={{
            fontSize: '0.75rem',
            fontWeight: 600,
            opacity: 0.6,
          }}
        >
          Image not available
        </Typography>
      </Box>
    );
  }

  return <Box component="img" src={src} alt={alt} sx={sx} onError={() => setHasError(true)} />;
};

// -----------------------------------------------------------------------------
// Status Fallback
// -----------------------------------------------------------------------------

const SectionStatus = ({
  loading = false,
  error = false,
}: {
  loading?: boolean;
  error?: boolean;
}) => {
  const title = loading
    ? 'Discovering our latest work'
    : error
      ? 'Something went wrong'
      : 'Great stories are on their way';

  const description = loading
    ? 'We are gathering our latest delivery stories and client successes. This will only take a moment.'
    : error
      ? 'We could not retrieve our case studies right now. Please visit us again shortly.'
      : 'Every delivery has a story. We are preparing our latest projects and success stories to share with you soon.';

  return (
    <Section>
      <SectionWrap>
        <Box sx={[CARD_SX, STATUS_CARD_SX]}>
          <Box sx={STATUS_CONTENT_SX}>
            <Box sx={STATUS_ICON_WRAP_SX}>
              {loading ? (
                <CircularProgress size={38} thickness={3} sx={{ color: palette.orange }} />
              ) : (
                <ImageIcon sx={STATUS_ICON_SX} />
              )}
            </Box>

            <Typography sx={STATUS_EYEBROW_SX}>
              <Box
                component="span"
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  bgcolor: palette.orange,
                }}
              />
              BRISBANE LOGISTICS
            </Typography>

            <Typography component="h2" sx={STATUS_TITLE_SX}>
              {title}
            </Typography>

            <Typography sx={STATUS_DESCRIPTION_SX}>{description}</Typography>
          </Box>
        </Box>
      </SectionWrap>
    </Section>
  );
};

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

interface ActiveLightbox {
  studyId: string;
  imageIndex: number;
}

// -----------------------------------------------------------------------------
// Case Studies Section
// -----------------------------------------------------------------------------

export const CaseStudySection = () => {
  const { data, isLoading, isError, refetch } = useGetLatestCaseStudiesQuery();

  const latest = useMemo<ApiCaseStudy[]>(
    () => data?.latest ?? [],
    [data?.latest],
  );

  const fallback = useFallback({
    isError,
    isEmpty: !isLoading && !isError && latest.length === 0,
    onRetry: refetch,
    error: {
      eyebrow: 'Case Studies',
      title: 'Something went wrong',
      description:
        'We could not retrieve our case studies right now. Please try again shortly.',
    },
    empty: {
      eyebrow: 'Our Latest Work',
      title: 'Great stories are on their way',
      description:
        'Every delivery has a story. We are preparing our latest projects and success stories to share with you soon.',
    },
  });

  const navigate = useNavigate();

  const [activeLightbox, setActiveLightbox] = useState<ActiveLightbox | null>(null);

  // ---------------------------------------------------------------------------
  // Selected case study for the lightbox
  // ---------------------------------------------------------------------------

  const selectedStudy = useMemo(
    () => latest.find((study) => study.id === activeLightbox?.studyId) ?? null,
    [latest, activeLightbox?.studyId],
  );

  // ---------------------------------------------------------------------------
  // Selected case study images
  // ---------------------------------------------------------------------------

  const images = useMemo(
    () =>
      selectedStudy
        ? [
            {
              src: selectedStudy.images.main,
              alt: 'Tile cases loaded and ready to leave',
            },
            {
              src: selectedStudy.images.topRight,
              alt: 'Cases delivered to the project site',
            },
            {
              src: selectedStudy.images.bottomRight,
              alt: 'Cases wrapped and strapped in the van',
            },
          ]
        : [],
    [selectedStudy],
  );

  const activeIndex = activeLightbox?.imageIndex ?? null;

  const isOpen = activeLightbox !== null && selectedStudy !== null;

  // ---------------------------------------------------------------------------
  // Lightbox handlers
  // ---------------------------------------------------------------------------

  const closeLightbox = useCallback(() => {
    setActiveLightbox(null);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveLightbox((current) => {
      if (!current || images.length === 0) return current;

      return {
        ...current,
        imageIndex: (current.imageIndex - 1 + images.length) % images.length,
      };
    });
  }, [images.length]);

  const handleNext = useCallback(() => {
    setActiveLightbox((current) => {
      if (!current || images.length === 0) return current;

      return {
        ...current,
        imageIndex: (current.imageIndex + 1) % images.length,
      };
    });
  }, [images.length]);

  // ---------------------------------------------------------------------------
  // Keyboard navigation
  // ---------------------------------------------------------------------------

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();

      if (event.key === 'ArrowLeft') handlePrev();

      if (event.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeLightbox, handlePrev, handleNext]);

  // ---------------------------------------------------------------------------
  // Loading, Error and Empty States
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return <SectionStatus loading />;
  }

  if (fallback) {
    return <Fallback {...fallback} />;
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <>
      {/* ================================================================= */}
      {/* Latest Case Studies */}
      {/* ================================================================= */}

      {latest.map((study) => {
        const studyImages = [
          {
            src: study.images.main,
            alt: 'Tile cases loaded and ready to leave',
          },
          {
            src: study.images.topRight,
            alt: 'Cases delivered to the project site',
          },
          {
            src: study.images.bottomRight,
            alt: 'Cases wrapped and strapped in the van',
          },
        ];

        return (
          <Section key={study.id}>
            <SectionWrap>
              <Box sx={CARD_SX}>
                <Box sx={IMAGE_GRID_SX}>
                  {studyImages.map((img, index) => (
                    <Box
                      key={`${study.id}-image-${index}`}
                      component="button"
                      type="button"
                      onClick={() =>
                        setActiveLightbox({
                          studyId: study.id,
                          imageIndex: index,
                        })
                      }
                      aria-label={`View image ${index + 1} of ${study.title}`}
                      sx={IMAGE_BOX_SX(index === 0)}
                    >
                      <SafeImage src={img.src} alt={img.alt} />
                    </Box>
                  ))}
                </Box>

                {/* ----------------------------------------------------- */}
                {/* Case Study Content */}
                {/* ----------------------------------------------------- */}

                <Box sx={CONTENT_COLUMN_SX}>
                  {/* Tag */}

                  <Box sx={TAG_SX}>
                    <span>✦</span> {study.tag}
                  </Box>

                  {/* Title */}

                  <Typography component="h2" sx={TITLE_SX}>
                    {study.title}
                  </Typography>

                  {/* Description */}

                  <Typography sx={DESCRIPTION_SX}>{study.description}</Typography>

                  {/* ------------------------------------------------- */}
                  {/* Case Study Points */}
                  {/* ------------------------------------------------- */}

                  <Box sx={POINTS_LIST_SX}>
                    {study.points.map((point) => (
                      <Box key={point.id} sx={POINT_ROW_SX}>
                        <Box sx={POINT_ICON_BOX_SX}>
                          {createElement(getIcon(point.iconKey), { fontSize: 'small' })}
                        </Box>

                        <Box>
                          <Typography sx={POINT_LABEL_SX}>{point.label}</Typography>

                          <Typography sx={POINT_DESC_SX}>{point.desc}</Typography>
                        </Box>
                      </Box>
                    ))}
                  </Box>

                  {/* Button */}

                  <AppButton
                    color="primary"
                    size="large"
                    endIcon={<ArrowForward />}
                    onClick={() => navigate(study.path)}
                  >
                    Read delivery case study
                  </AppButton>
                </Box>
              </Box>
            </SectionWrap>
          </Section>
        );
      })}

      {/* ================================================================= */}
      {/* Shared Image Lightbox */}
      {/* ================================================================= */}

      <Modal
        open={isOpen}
        onClose={closeLightbox}
        hideHeader
        size="xl"
        paperSx={{
          bgcolor: '#000',
          overflow: 'hidden',
          borderRadius: '16px',
        }}
      >
        <Box sx={LIGHTBOX_WRAPPER_SX}>
          {/* Close */}

          <IconButton onClick={closeLightbox} aria-label="Close" sx={CLOSE_BUTTON_SX}>
            <Close />
          </IconButton>

          {/* Previous */}

          <IconButton
            onClick={handlePrev}
            aria-label="Previous image"
            sx={{
              ...NAV_BUTTON_SX,
              left: 24,
            }}
          >
            <ChevronLeft fontSize="large" />
          </IconButton>

          {/* Selected Case Study Images */}

          {images.map((img, index) => (
            <Box
              key={`${selectedStudy?.id}-lightbox-${index}`}
              sx={LIGHTBOX_IMAGE_SX(index === activeIndex)}
            >
              <SafeImage
                src={img.src}
                alt={img.alt}
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                }}
              />
            </Box>
          ))}

          {/* Next */}

          <IconButton
            onClick={handleNext}
            aria-label="Next image"
            sx={{
              ...NAV_BUTTON_SX,
              right: 24,
            }}
          >
            <ChevronRight fontSize="large" />
          </IconButton>

          {/* Image Counter */}

          <Box sx={COUNTER_SX}>
            {activeIndex !== null ? `${activeIndex + 1} / ${images.length}` : ''}
          </Box>
        </Box>
      </Modal>
    </>
  );
};
