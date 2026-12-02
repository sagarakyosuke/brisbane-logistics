
import { useState, createElement, type ElementType } from 'react';
import {
  alpha,
  Box,
  Typography,
  IconButton,
  Skeleton,
  type SxProps,
  type Theme,
} from '@mui/material';
import {
  ArrowBack,
  CheckCircle,
  Close,
  ZoomIn,
  AccessTime,
  Image as ImageIcon,
  Inventory2Outlined,
  Refresh,
  ArrowForward,
  LocalShippingOutlined,
  TrendingUp,
} from '@mui/icons-material';
import { useNavigate } from 'react-router';

import { Section, SectionWrap, SectionEyebrow } from '@/components/sections';
import { AppButton } from '@/components/buttons';
import { Modal } from '@/components/dialogs/modals';
import { palette, shadows } from '@/utilities/themes';
import { useGetTheResultQuery } from '@/utilities/hooks/api';

/* =====================================================================
 * Icon Mapping
 * ===================================================================== */

const ICONS: Record<string, ElementType> = {
  access_time: AccessTime,
};

const getIcon = (key?: string) => (key ? ICONS[key] : undefined) || ImageIcon;

/* =====================================================================
 * Static styles
 * ===================================================================== */

const GALLERY_GRID_SX: SxProps<Theme> = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', md: '1.2fr 1fr' },
  gridTemplateRows: { xs: 'auto', md: '1fr 1fr' },
  gap: { xs: '16px', md: '20px' },
  mb: { xs: 6, md: 10 },
  height: { xs: 'auto', md: '520px' },
};

const GALLERY_BTN_SX = (isMain: boolean): SxProps<Theme> => ({
  position: 'relative',
  padding: 0,
  border: 'none',
  bgcolor: palette.mist,
  cursor: 'zoom-in',
  borderRadius: '20px',
  overflow: 'hidden',
  display: 'block',
  width: '100%',
  height: '100%',
  minHeight: { xs: 220, md: 0 },
  gridRow: isMain ? '1 / 3' : 'auto',
  '&:hover .zoom-overlay': { opacity: 1 },
  '&:hover .gallery-img': { transform: 'scale(1.05)' },
});

const GALLERY_IMG_SX: SxProps<Theme> = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  display: 'block',
  transition: 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)',
};

const GALLERY_FALLBACK_SX: SxProps<Theme> = {
  width: '100%',
  height: '100%',
  minHeight: 220,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 1,
  color: palette.muted,
  bgcolor: palette.mist,
};

const ZOOM_OVERLAY_SX: SxProps<Theme> = {
  position: 'absolute',
  inset: 0,
  bgcolor: 'rgba(18,26,87,0.3)',
  opacity: 0,
  transition: 'opacity 0.3s',
  display: 'grid',
  placeItems: 'center',
  pointerEvents: 'none',
  zIndex: 2,
};

const ZOOM_ICON_SX: SxProps<Theme> = {
  color: palette.white,
  fontSize: 48,
  filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.3))',
};

const LAYOUT_SX: SxProps<Theme> = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', md: '1.2fr 0.8fr' },
  gap: { xs: 6, md: 10 },
  alignItems: 'start',
};

const LEFT_COLUMN_SX: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
};

const CONTENT_CARD_SX: SxProps<Theme> = {
  bgcolor: palette.white,
  p: { xs: 4, md: 6 },
  borderRadius: '24px',
  boxShadow: shadows.base,
  border: `1px solid ${palette.line}`,
};

const TITLE_SX: SxProps<Theme> = {
  fontSize: 'clamp(1.8rem, 3vw, 2.2rem)',
  fontWeight: 800,
  color: palette.navy,
  mb: 3,
  lineHeight: 1.2,
};

const TEXT_SX: SxProps<Theme> = {
  fontSize: '1.1rem',
  color: palette.muted,
  lineHeight: 1.8,
  mb: 6,
};

const STEP_LIST_SX: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
};

const STEP_ITEM_SX = (isLast: boolean): SxProps<Theme> => ({
  display: 'flex',
  gap: 3,
  position: 'relative',
  pb: isLast ? 0 : 4,
});

const STEP_LINE_SX: SxProps<Theme> = {
  position: 'absolute',
  left: 19,
  top: 40,
  bottom: 0,
  width: 2,
  bgcolor: palette.peach2,
};

const STEP_NUM_SX: SxProps<Theme> = {
  width: 40,
  height: 40,
  flexShrink: 0,
  borderRadius: '50%',
  bgcolor: palette.navy,
  color: palette.white,
  display: 'grid',
  placeItems: 'center',
  fontWeight: 800,
  fontSize: '1rem',
  position: 'relative',
  zIndex: 2,
  boxShadow: `0 0 0 4px ${palette.white}`,
};

const STEP_TITLE_SX: SxProps<Theme> = {
  fontSize: '1.15rem',
  fontWeight: 700,
  color: palette.navy,
  mb: 1,
};

const STEP_DESC_SX: SxProps<Theme> = {
  fontSize: '0.95rem',
  color: palette.muted,
  lineHeight: 1.6,
};

const RESULT_CARD_SX: SxProps<Theme> = {
  position: { md: 'sticky' },
  top: { md: 120 },
  bgcolor: palette.peach,
  borderRadius: '24px',
  p: { xs: 4, md: 5 },
  borderLeft: `6px solid ${palette.orange}`,
  boxShadow: shadows.sm,
};

const RESULT_ICON_WRAP_SX: SxProps<Theme> = {
  width: 56,
  height: 56,
  borderRadius: '16px',
  bgcolor: palette.white,
  color: palette.orange,
  display: 'grid',
  placeItems: 'center',
  mb: 4,
  boxShadow: shadows.sm,
};

const RESULT_TITLE_SX: SxProps<Theme> = {
  fontSize: 'clamp(2.2rem, 3.5vw, 2.8rem)',
  fontWeight: 800,
  color: palette.navy,
  lineHeight: 1.1,
  mb: 2,
};

const RESULT_SUBTITLE_SX: SxProps<Theme> = {
  fontSize: '1.1rem',
  color: palette.muted,
  mb: 4,
  pb: 4,
  borderBottom: `1px solid rgba(18,26,87,0.1)`,
};

const RESULT_POINT_ROW_SX: SxProps<Theme> = {
  display: 'flex',
  gap: 2,
  alignItems: 'flex-start',
  mb: 2.5,
  '&:last-child': { mb: 0 },
};

const RESULT_POINT_ICON_SX: SxProps<Theme> = {
  color: palette.orange,
  fontSize: 22,
  mt: 0.2,
};

const RESULT_POINT_TEXT_SX: SxProps<Theme> = {
  fontSize: '1rem',
  color: palette.navy,
  fontWeight: 600,
  lineHeight: 1.5,
};

const LIGHTBOX_CONTENT_SX: SxProps<Theme> = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  bgcolor: '#000',
  position: 'relative',
  p: 0,
};

const LIGHTBOX_IMG_SX: SxProps<Theme> = {
  maxWidth: '100%',
  maxHeight: '85vh',
  objectFit: 'contain',
  display: 'block',
};

const LIGHTBOX_CLOSE_SX: SxProps<Theme> = {
  position: 'absolute',
  top: 16,
  right: 16,
  bgcolor: 'rgba(255,255,255,0.15)',
  color: palette.white,
  backdropFilter: 'blur(8px)',
  zIndex: 10,
  '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
};

/* =====================================================================
 * Fallback styles
 * ===================================================================== */

const FALLBACK_WRAP_SX: SxProps<Theme> = {
  position: 'relative',
  overflow: 'hidden',
  borderRadius: { xs: '24px', md: '32px' },
  border: `1px solid ${alpha(palette.navy, 0.08)}`,
  background: `linear-gradient(135deg, ${palette.white} 0%, ${palette.mist} 100%)`,
  boxShadow: shadows.base,
  px: { xs: 3, sm: 5, md: 8 },
  py: { xs: 6, md: 9 },
};

const FALLBACK_DECORATION_SX: SxProps<Theme> = {
  position: 'absolute',
  width: { xs: 180, md: 300 },
  height: { xs: 180, md: 300 },
  borderRadius: '50%',
  bgcolor: alpha(palette.orange, 0.07),
  pointerEvents: 'none',
};

const FALLBACK_ICON_SX: SxProps<Theme> = {
  width: 76,
  height: 76,
  borderRadius: '24px',
  display: 'grid',
  placeItems: 'center',
  color: palette.white,
  background: `linear-gradient(135deg, ${palette.navy}, ${alpha(palette.navy, 0.78)})`,
  boxShadow: `0 14px 32px ${alpha(palette.navy, 0.2)}`,
  mb: 3,
};

const FALLBACK_TITLE_SX: SxProps<Theme> = {
  color: palette.navy,
  fontWeight: 800,
  fontSize: 'clamp(2rem, 4vw, 3.2rem)',
  lineHeight: 1.12,
  letterSpacing: '-0.04em',
  maxWidth: 680,
  mx: 'auto',
};

const FALLBACK_TEXT_SX: SxProps<Theme> = {
  color: palette.muted,
  fontSize: { xs: '1rem', md: '1.1rem' },
  lineHeight: 1.8,
  maxWidth: 620,
  mx: 'auto',
  mt: 2,
};

const FALLBACK_FEATURES_SX: SxProps<Theme> = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
  gap: 2,
  width: '100%',
  maxWidth: 850,
  mt: { xs: 5, md: 6 },
};

const FALLBACK_FEATURE_SX: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'center',
  gap: 1.5,
  textAlign: 'left',
  p: 2,
  borderRadius: '16px',
  bgcolor: alpha(palette.white, 0.85),
  border: `1px solid ${alpha(palette.navy, 0.07)}`,
};

const FALLBACK_FEATURE_ICON_SX: SxProps<Theme> = {
  color: palette.orange,
  fontSize: 25,
  flexShrink: 0,
};

const STATE_CARD_SX: SxProps<Theme> = {
  maxWidth: 850,
  mx: 'auto',
  borderRadius: '24px',
  p: { xs: 3, md: 5 },
  bgcolor: palette.white,
  border: `1px solid ${palette.line}`,
  boxShadow: shadows.base,
  textAlign: 'center',
};

const SECTION_LABEL_SX: SxProps<Theme> = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 1,
  color: palette.orange,
  fontWeight: 800,
  fontSize: '0.75rem',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  mb: 2,
};

const EMPTY_CONTENT_SX: SxProps<Theme> = {
  color: palette.muted,
  fontSize: '0.95rem',
  lineHeight: 1.7,
  fontStyle: 'italic',
};

/* =====================================================================
 * Fallback Components
 * ===================================================================== */

const EmptyState = ({ onBack }: { onBack: () => void }) => (
  <Section>
    <SectionWrap>
      <Box sx={FALLBACK_WRAP_SX}>
        <Box
          sx={{
            ...FALLBACK_DECORATION_SX,
            top: -100,
            right: -80,
          }}
        />
        <Box
          sx={{
            ...FALLBACK_DECORATION_SX,
            bottom: -160,
            left: -100,
            bgcolor: alpha(palette.navy, 0.045),
          }}
        />

        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            alignItems: 'center',
            flexDirection: 'column',
            textAlign: 'center',
          }}
        >
          <Box sx={FALLBACK_ICON_SX}>
            <Inventory2Outlined sx={{ fontSize: 38 }} />
          </Box>

          <Typography sx={SECTION_LABEL_SX}>
            <TrendingUp sx={{ fontSize: 16 }} />
            More stories ahead
          </Typography>

          <Typography component="h2" sx={FALLBACK_TITLE_SX}>
            More successful deliveries are on the way.
          </Typography>

          <Typography sx={FALLBACK_TEXT_SX}>
            We're preparing more case study results to share how Brisbane
            Logistics helps businesses move forward with reliable logistics
            and delivery solutions.
          </Typography>

          <Box sx={FALLBACK_FEATURES_SX}>
            <Box sx={FALLBACK_FEATURE_SX}>
              <CheckCircle sx={FALLBACK_FEATURE_ICON_SX} />
              <Typography sx={{ color: palette.navy, fontWeight: 700, fontSize: '0.9rem' }}>
                Reliable logistics
              </Typography>
            </Box>

            <Box sx={FALLBACK_FEATURE_SX}>
              <LocalShippingOutlined sx={FALLBACK_FEATURE_ICON_SX} />
              <Typography sx={{ color: palette.navy, fontWeight: 700, fontSize: '0.9rem' }}>
                Delivery expertise
              </Typography>
            </Box>

            <Box sx={FALLBACK_FEATURE_SX}>
              <TrendingUp sx={FALLBACK_FEATURE_ICON_SX} />
              <Typography sx={{ color: palette.navy, fontWeight: 700, fontSize: '0.9rem' }}>
                Business growth
              </Typography>
            </Box>
          </Box>

          <Box sx={{ mt: 5 }}>
            <AppButton
              color="primary"
              size="large"
              endIcon={<ArrowForward />}
              onClick={onBack}
            >
              Explore our case studies
            </AppButton>
          </Box>
        </Box>
      </Box>
    </SectionWrap>
  </Section>
);

const LoadingState = () => (
  <Section>
    <SectionWrap>
      <Box sx={STATE_CARD_SX}>
        <Skeleton
          variant="rounded"
          width={68}
          height={68}
          sx={{ mx: 'auto', mb: 3, borderRadius: '20px' }}
        />
        <Skeleton width="55%" height={22} sx={{ mx: 'auto' }} />
        <Skeleton width="80%" height={48} sx={{ mx: 'auto', mt: 1 }} />
        <Skeleton width="65%" height={24} sx={{ mx: 'auto', mt: 1 }} />

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
            gap: 2,
            mt: 5,
          }}
        >
          {[1, 2, 3].map((item) => (
            <Skeleton
              key={item}
              variant="rounded"
              height={76}
              sx={{ borderRadius: '16px' }}
            />
          ))}
        </Box>

        <Typography sx={{ color: palette.muted, mt: 3, fontSize: '0.9rem' }}>
          Preparing the results of our work...
        </Typography>
      </Box>
    </SectionWrap>
  </Section>
);

const ErrorState = ({
  onRetry,
  onBack,
}: {
  onRetry: () => void;
  onBack: () => void;
}) => (
  <Section>
    <SectionWrap>
      <Box sx={STATE_CARD_SX}>
        <Box
          sx={{
            ...FALLBACK_ICON_SX,
            mx: 'auto',
            bgcolor: alpha(palette.orange, 0.12),
            background: 'none',
            color: palette.orange,
            boxShadow: 'none',
          }}
        >
          <Refresh sx={{ fontSize: 38 }} />
        </Box>

        <Typography component="h2" sx={{ ...FALLBACK_TITLE_SX, fontSize: 'clamp(1.7rem, 3vw, 2.4rem)' }}>
          We couldn't load the results.
        </Typography>

        <Typography sx={FALLBACK_TEXT_SX}>
          Something interrupted the request. Please try again in a moment.
        </Typography>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: 2,
            mt: 4,
          }}
        >
          <AppButton color="primary" size="large" onClick={onRetry}>
            Try again
          </AppButton>

          <AppButton
            color="outline"
            size="large"
            startIcon={<ArrowBack />}
            onClick={onBack}
          >
            Back to case studies
          </AppButton>
        </Box>
      </Box>
    </SectionWrap>
  </Section>
);

/* =====================================================================
 * Component
 * ===================================================================== */

export const TheResultSection = () => {
  const navigate = useNavigate();

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useGetTheResultQuery();

  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<string[]>([]);

  const results = data?.results ?? [];

  if (isLoading) {
    return <LoadingState />;
  }

  if (isError) {
    return (
      <ErrorState
        onRetry={() => void refetch()}
        onBack={() => navigate('/case-studies')}
      />
    );
  }

  if (results.length === 0) {
    return <EmptyState onBack={() => navigate('/case-studies')} />;
  }

  return (
    <>
      {results.map((data) => {
        const galleryImages = [
          { src: data.images?.main, alt: 'Tile cases loaded', isMain: true },
          { src: data.images?.topRight, alt: 'Cases delivered', isMain: false },
          { src: data.images?.bottomRight, alt: 'Cases wrapped', isMain: false },
        ];

        const steps = data.response?.steps ?? [];
        const points = data.result?.points ?? [];

        return (
          <Section key={data.id}>
            <SectionWrap>
              <Box sx={GALLERY_GRID_SX}>
                {galleryImages.map((img, idx) => {
                  const imageKey = `${data.id}-gallery-${idx}`;
                  const hasImage = Boolean(img.src) && !brokenImages.includes(imageKey);

                  return (
                    <Box
                      key={imageKey}
                      component="button"
                      type="button"
                      aria-label={hasImage ? `View ${img.alt}` : `${img.alt} unavailable`}
                      disabled={!hasImage}
                      onClick={() => img.src && hasImage && setActiveImage(img.src)}
                      sx={{
                        ...GALLERY_BTN_SX(img.isMain),
                        cursor: hasImage ? 'zoom-in' : 'default',
                        '&:disabled': { cursor: 'default' },
                      }}
                    >
                      {hasImage ? (
                        <Box
                          component="img"
                          src={img.src!}
                          alt={img.alt}
                          className="gallery-img"
                          sx={GALLERY_IMG_SX}
                          onError={() =>
                            setBrokenImages((current) =>
                              current.includes(imageKey)
                                ? current
                                : [...current, imageKey],
                            )
                          }
                        />
                      ) : (
                        <Box sx={GALLERY_FALLBACK_SX}>
                          <ImageIcon sx={{ fontSize: 48 }} />
                          <Typography sx={{ fontSize: '0.8rem', fontWeight: 600 }}>
                            Image unavailable
                          </Typography>
                        </Box>
                      )}

                      {hasImage && (
                        <Box className="zoom-overlay" sx={ZOOM_OVERLAY_SX}>
                          <ZoomIn sx={ZOOM_ICON_SX} />
                        </Box>
                      )}
                    </Box>
                  );
                })}
              </Box>

              <Box sx={LAYOUT_SX}>
                <Box sx={LEFT_COLUMN_SX}>
                  <Box sx={CONTENT_CARD_SX}>
                    <Box>
                      <Typography component="h2" sx={TITLE_SX}>
                        {data.challenge?.title || 'The challenge'}
                      </Typography>

                      <Typography sx={data.challenge?.desc ? TEXT_SX : EMPTY_CONTENT_SX}>
                        {data.challenge?.desc || 'Challenge details are currently unavailable.'}
                      </Typography>
                    </Box>

                    <Box>
                      <Typography component="h2" sx={TITLE_SX}>
                        {data.response?.title || 'Our response'}
                      </Typography>

                      {steps.length > 0 ? (
                        <Box sx={STEP_LIST_SX}>
                          {steps.map((step, index) => {
                            const isLast = index === steps.length - 1;

                            return (
                              <Box
                                key={`${data.id}-step-${step.step || index}`}
                                sx={STEP_ITEM_SX(isLast)}
                              >
                                {!isLast && <Box sx={STEP_LINE_SX} />}

                                <Box sx={STEP_NUM_SX}>
                                  {step.step || index + 1}
                                </Box>

                                <Box sx={{ pt: 0.5 }}>
                                  <Typography sx={STEP_TITLE_SX}>
                                    {step.title || 'Response step'}
                                  </Typography>

                                  <Typography sx={STEP_DESC_SX}>
                                    {step.desc || 'Further details are being prepared.'}
                                  </Typography>
                                </Box>
                              </Box>
                            );
                          })}
                        </Box>
                      ) : (
                        <Typography sx={EMPTY_CONTENT_SX}>
                          Details of our response are currently being prepared.
                        </Typography>
                      )}
                    </Box>
                  </Box>

                  <Box>
                    <AppButton
                      color="outline"
                      size="large"
                      startIcon={<ArrowBack />}
                      onClick={() => navigate('/case-studies')}
                    >
                      Back to case studies
                    </AppButton>
                  </Box>
                </Box>

                <Box sx={RESULT_CARD_SX}>
                  <SectionEyebrow>
                    {data.result?.eyebrow || 'The result'}
                  </SectionEyebrow>

                  <Box sx={RESULT_ICON_WRAP_SX}>
                    {createElement(getIcon(data.result?.iconKey), {
                      fontSize: 'large',
                    })}
                  </Box>

                  <Typography component="h3" sx={RESULT_TITLE_SX}>
                    {data.result?.title || 'Results that make a difference'}
                  </Typography>

                  <Typography sx={RESULT_SUBTITLE_SX}>
                    {data.result?.subtitle || 'More details about this outcome are coming soon.'}
                  </Typography>

                  <Box>
                    {points.length > 0 ? (
                      points.map((point, idx) => (
                        <Box
                          key={`${data.id}-result-point-${idx}`}
                          sx={RESULT_POINT_ROW_SX}
                        >
                          <CheckCircle sx={RESULT_POINT_ICON_SX} />

                          <Typography sx={RESULT_POINT_TEXT_SX}>
                            {point}
                          </Typography>
                        </Box>
                      ))
                    ) : (
                      <Typography sx={EMPTY_CONTENT_SX}>
                        Additional results are currently being prepared.
                      </Typography>
                    )}
                  </Box>
                </Box>
              </Box>
            </SectionWrap>
          </Section>
        );
      })}

      <Modal
        open={!!activeImage}
        onClose={() => setActiveImage(null)}
        hideHeader
        size="lg"
        paperSx={{
          bgcolor: '#000',
          overflow: 'hidden',
          borderRadius: '16px',
          boxShadow: '0 24px 64px -12px rgba(0,0,0,0.8)',
        }}
      >
        <Box sx={LIGHTBOX_CONTENT_SX}>
          <IconButton
            onClick={() => setActiveImage(null)}
            aria-label="Close image preview"
            sx={LIGHTBOX_CLOSE_SX}
          >
            <Close />
          </IconButton>

          {activeImage && (
            <Box
              component="img"
              src={activeImage}
              alt="Enlarged case study"
              sx={LIGHTBOX_IMG_SX}
            />
          )}
        </Box>
      </Modal>
    </>
  );
};
