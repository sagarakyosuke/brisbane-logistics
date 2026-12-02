
import { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Typography,
  IconButton,
  Button,
  Skeleton,
  type SxProps,
  type Theme,
} from '@mui/material';
import {
  FormatQuote,
  ChevronLeft,
  ChevronRight,
  MessageOutlined,
  Refresh,
} from '@mui/icons-material';
import { Section, SectionWrap, SectionEyebrow } from '@/components/sections';
import { palette } from '@/utilities/themes';
import { useGetClientFeedbacksQuery } from '@/utilities/hooks/api';
import type { ClientFeedback } from '@/utilities/data/case-studies/client-testimonials/client-feedbacks';

/* =====================================================================
 * Constants
 * ===================================================================== */

const AUTOPLAY_INTERVAL_MS = 5000;

/* =====================================================================
 * Static Styles
 * ===================================================================== */

const HEADER_WRAPPER_SX: SxProps<Theme> = {
  mb: 5,
};

const TITLE_SX: SxProps<Theme> = {
  fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
  fontWeight: 800,
  color: palette.navy,
  lineHeight: 1.1,
  mt: 1,
};

const CARD_SX: SxProps<Theme> = {
  position: 'relative',
  bgcolor: palette.white,
  border: `1px solid ${palette.line}`,
  borderLeft: `4px solid ${palette.orange}`,
  borderRadius: '16px',
  p: { xs: 4, md: 6 },
  boxShadow: '0 20px 40px -20px rgba(18,26,87,0.08)',
  overflow: 'hidden',
};

const QUOTE_ICON_SX: SxProps<Theme> = {
  fontSize: 56,
  color: palette.orange,
  mb: 3,
  display: 'block',
  transform: 'rotate(180deg)',
};

const VIEWPORT_SX: SxProps<Theme> = {
  position: 'relative',
  overflow: 'hidden',
  width: '100%',
  mb: 4,
  minHeight: 140,
};

const trackSx = (currentIndex: number, total: number): SxProps<Theme> => ({
  display: 'flex',
  width: `${total * 100}%`,
  transform: `translateX(-${(currentIndex * 100) / total}%)`,
  transition: 'transform 0.5s ease-in-out',
});

const slideSx = (total: number): SxProps<Theme> => ({
  width: `${100 / total}%`,
  flexShrink: 0,
});

const QUOTE_TEXT_SX: SxProps<Theme> = {
  fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)',
  fontWeight: 700,
  color: palette.navy,
  lineHeight: 1.4,
  mb: 2,
};

const META_TEXT_SX: SxProps<Theme> = {
  fontSize: '0.9rem',
  color: palette.muted,
  fontWeight: 600,
};

const DIVIDER_SX: SxProps<Theme> = {
  height: 1,
  width: '100%',
  bgcolor: palette.line,
  mb: 3,
};

const CONTROLS_ROW_SX: SxProps<Theme> = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: 2,
};

const NAV_GROUP_SX: SxProps<Theme> = {
  display: 'flex',
  alignItems: 'center',
  gap: 2,
};

const NAV_BUTTON_SX: SxProps<Theme> = {
  border: `1px solid ${palette.line}`,
  color: palette.navy,
  width: 40,
  height: 40,
  '&:hover': { bgcolor: palette.mist },
};

const DOTS_GROUP_SX: SxProps<Theme> = {
  display: 'flex',
  gap: 1,
  alignItems: 'center',
};

const dotSx = (isActive: boolean): SxProps<Theme> => ({
  width: isActive ? 24 : 8,
  height: 8,
  borderRadius: '999px',
  bgcolor: isActive ? palette.orange : palette.line,
  border: 'none',
  p: 0,
  cursor: 'pointer',
  transition: 'all 0.3s ease',
});

const DISCLAIMER_SX: SxProps<Theme> = {
  fontSize: '0.85rem',
  color: palette.muted,
};

const FALLBACK_CARD_SX: SxProps<Theme> = {
  ...CARD_SX,
  minHeight: 300,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  gap: 2,
  borderLeft: `4px solid ${palette.orange}`,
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

const LOADING_CARD_SX: SxProps<Theme> = {
  ...CARD_SX,
  minHeight: 300,
};

/* =====================================================================
 * ClientFeedbacksSection
 * ===================================================================== */

export const ClientFeedbacksSection = () => {
  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useGetClientFeedbacksQuery();

  const feedbacks: ClientFeedback[] = data?.feedbacks ?? [];

  const [currentIndex, setCurrentIndex] = useState(0);
  const total = feedbacks.length;
  const activeIndex = total > 0 ? currentIndex % total : 0;

  const handlePrev = useCallback(() => {
    if (total === 0) return;
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    if (total === 0) return;
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (total <= 1) return;

    const timer = setInterval(handleNext, AUTOPLAY_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [currentIndex, handleNext, total]);

  return (
    <Section skipAlternate={false}>
      <SectionWrap>
        <Box sx={HEADER_WRAPPER_SX}>
          <SectionEyebrow>Client Feedback</SectionEyebrow>
          <Typography component="h2" sx={TITLE_SX}>
            What our clients appreciate.
          </Typography>
        </Box>

        {/* Loading State */}
        {isLoading && (
          <Box sx={LOADING_CARD_SX}>
            <Skeleton
              variant="circular"
              width={56}
              height={56}
              sx={{ mb: 3 }}
            />

            <Skeleton
              variant="text"
              width="85%"
              height={42}
            />

            <Skeleton
              variant="text"
              width="65%"
              height={42}
              sx={{ mb: 3 }}
            />

            <Box sx={DIVIDER_SX} />

            <Skeleton
              variant="text"
              width={180}
              height={24}
              sx={{ alignSelf: 'flex-start' }}
            />
          </Box>
        )}

        {/* Error State */}
        {!isLoading && isError && (
          <Box sx={FALLBACK_CARD_SX}>
            <Box sx={FALLBACK_ICON_SX}>
              <Refresh sx={{ fontSize: 34 }} />
            </Box>

            <Typography component="h3" sx={FALLBACK_TITLE_SX}>
              Unable to load client feedback.
            </Typography>

            <Typography sx={FALLBACK_DESCRIPTION_SX}>
              We couldn't retrieve the client testimonials right now.
              Please try again.
            </Typography>

            <Button
              variant="outlined"
              color="primary"
              startIcon={<Refresh />}
              onClick={() => refetch()}
              sx={{ mt: 1, textTransform: 'none', fontWeight: 700 }}
            >
              Try Again
            </Button>
          </Box>
        )}

        {/* Empty State */}
        {!isLoading && !isError && total === 0 && (
          <Box sx={FALLBACK_CARD_SX}>
            <Box sx={FALLBACK_ICON_SX}>
              <MessageOutlined sx={{ fontSize: 36 }} />
            </Box>

            <Typography component="h3" sx={FALLBACK_TITLE_SX}>
              Client feedback is coming soon.
            </Typography>

            <Typography sx={FALLBACK_DESCRIPTION_SX}>
              We're preparing client stories that highlight the support
              and service we provide.
            </Typography>

            <Typography
              sx={{
                mt: 1,
                color: palette.muted,
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              Client Feedback
            </Typography>
          </Box>
        )}

        {/* Testimonials Carousel */}
        {!isLoading && !isError && total > 0 && (
          <Box sx={CARD_SX}>
            <FormatQuote sx={QUOTE_ICON_SX} />

            <Box sx={VIEWPORT_SX}>
              <Box sx={trackSx(activeIndex, total)}>
                {feedbacks.map((feedback) => (
                  <Box key={feedback.id} sx={slideSx(total)}>
                    <Typography sx={QUOTE_TEXT_SX}>
                      {feedback.quote}
                    </Typography>

                    <Typography sx={META_TEXT_SX}>
                      {feedback.meta}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            <Box sx={DIVIDER_SX} />

            <Box sx={CONTROLS_ROW_SX}>
              <Box sx={NAV_GROUP_SX}>
                <IconButton
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  size="small"
                  sx={NAV_BUTTON_SX}
                >
                  <ChevronLeft fontSize="small" />
                </IconButton>

                <Box sx={DOTS_GROUP_SX}>
                  {feedbacks.map((feedback, index) => (
                    <Box
                      key={feedback.id}
                      component="button"
                      type="button"
                      onClick={() => setCurrentIndex(index)}
                      aria-label={`Go to testimonial ${index + 1}`}
                      aria-current={index === activeIndex}
                      sx={dotSx(index === activeIndex)}
                    />
                  ))}
                </Box>

                <IconButton
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  size="small"
                  sx={NAV_BUTTON_SX}
                >
                  <ChevronRight fontSize="small" />
                </IconButton>
              </Box>

              <Typography sx={DISCLAIMER_SX}>
                Client identities remain private.
              </Typography>
            </Box>
          </Box>
        )}
      </SectionWrap>
    </Section>
  );
};
