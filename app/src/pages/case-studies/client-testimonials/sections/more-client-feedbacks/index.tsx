
import {
  Box,
  Typography,
  Divider,
  Skeleton,
  Button,
  type SxProps,
  type Theme,
} from '@mui/material';
import {
  FormatQuote,
  MessageOutlined,
  Refresh,
} from '@mui/icons-material';
import { Section, SectionWrap, SectionEyebrow } from '@/components/sections';
import { palette } from '@/utilities/themes';
import { useGetMoreClientFeedbacksQuery } from '@/utilities/hooks/api';
import type { MoreFeedback } from '@/utilities/data/case-studies/client-testimonials/more-client-feedbacks';

/* =====================================================================
 * Static Styles
 * ===================================================================== */

const HEADER_WRAPPER_SX: SxProps<Theme> = {
  mb: 6,
};

const TITLE_SX: SxProps<Theme> = {
  fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
  fontWeight: 800,
  color: palette.navy,
  lineHeight: 1.1,
  mt: 1,
};

const GRID_SX: SxProps<Theme> = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
  gap: 3,
  alignItems: 'stretch',
};

const CARD_SX: SxProps<Theme> = {
  position: 'relative',
  bgcolor: palette.white,
  border: `1px solid ${palette.line}`,
  borderRadius: '16px',
  p: 4,
  pt: 5,
  display: 'flex',
  flexDirection: 'column',
  minHeight: 280,
  transition: 'box-shadow 0.3s ease',
  '&:hover': {
    boxShadow: 'var(--shadow-sm)',
  },
};

const TOP_RIGHT_TAG_SX: SxProps<Theme> = {
  position: 'absolute',
  top: 16,
  right: 16,
  fontSize: '0.75rem',
  fontWeight: 600,
  color: palette.navy,
  bgcolor: palette.peach,
  px: 1.5,
  py: 0.5,
  borderRadius: '999px',
  whiteSpace: 'nowrap',
};

const QUOTE_ICON_SX: SxProps<Theme> = {
  fontSize: 36,
  color: palette.orange,
  mb: 2.5,
  display: 'block',
  transform: 'rotate(180deg)',
  lineHeight: 0,
};

const QUOTE_TEXT_SX: SxProps<Theme> = {
  fontSize: '1.05rem',
  fontWeight: 600,
  color: palette.navy,
  lineHeight: 1.6,
};

const CARD_FOOTER_SX: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  gap: 2.5,
  mt: 'auto',
  pt: 3,
};

const DIVIDER_SX: SxProps<Theme> = {
  borderColor: palette.line,
};

const AUTHOR_SX: SxProps<Theme> = {
  fontSize: '0.95rem',
  fontWeight: 700,
  color: palette.navy,
  lineHeight: 1.5,
};

const SAMPLE_BADGE_SX: SxProps<Theme> = {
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

/* =====================================================================
 * Fallback Styles
 * ===================================================================== */

const FALLBACK_CARD_SX: SxProps<Theme> = {
  bgcolor: palette.white,
  border: `1px solid ${palette.line}`,
  borderRadius: '16px',
  p: { xs: 4, md: 6 },
  minHeight: 300,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  gap: 2,
  boxShadow: '0 20px 40px -20px rgba(18,26,87,0.08)',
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

/* =====================================================================
 * MoreClientFeedbacksSection
 * ===================================================================== */

export const MoreClientFeedbacksSection = () => {
  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useGetMoreClientFeedbacksQuery();

  const feedbacks: MoreFeedback[] = data?.feedbacks ?? [];

  return (
    <Section skipAlternate={false}>
      <SectionWrap>
        <Box sx={HEADER_WRAPPER_SX}>
          <SectionEyebrow>More Client Feedback</SectionEyebrow>
          <Typography component="h2" sx={TITLE_SX}>
            From businesses we support.
          </Typography>
        </Box>

        {/* Loading State */}
        {isLoading && (
          <Box sx={GRID_SX}>
            {[1, 2, 3].map((item) => (
              <Box key={item} sx={CARD_SX}>
                <Skeleton
                  variant="rounded"
                  width={90}
                  height={24}
                  sx={{ alignSelf: 'flex-end', mb: 3 }}
                />

                <Skeleton variant="circular" width={36} height={36} sx={{ mb: 2 }} />
                <Skeleton variant="text" width="100%" height={28} />
                <Skeleton variant="text" width="90%" height={28} />
                <Skeleton variant="text" width="75%" height={28} />

                <Box sx={CARD_FOOTER_SX}>
                  <Divider sx={DIVIDER_SX} />
                  <Skeleton variant="text" width="55%" height={24} />
                  <Skeleton variant="rounded" width={75} height={22} />
                </Box>
              </Box>
            ))}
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
              We couldn't retrieve the additional client testimonials right now.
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
        {!isLoading && !isError && feedbacks.length === 0 && (
          <Box sx={FALLBACK_CARD_SX}>
            <Box sx={FALLBACK_ICON_SX}>
              <MessageOutlined sx={{ fontSize: 36 }} />
            </Box>

            <Typography component="h3" sx={FALLBACK_TITLE_SX}>
              More client stories are coming soon.
            </Typography>

            <Typography sx={FALLBACK_DESCRIPTION_SX}>
              We're preparing more stories from businesses that trust
              our logistics services.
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
              More Client Feedback
            </Typography>
          </Box>
        )}

        {/* Feedback Cards */}
        {!isLoading && !isError && feedbacks.length > 0 && (
          <Box sx={GRID_SX}>
            {feedbacks.map((feedback) => (
              <Box key={feedback.id} sx={CARD_SX}>
                <Box sx={TOP_RIGHT_TAG_SX}>{feedback.tag}</Box>

                <Box>
                  <FormatQuote sx={QUOTE_ICON_SX} />
                  <Typography sx={QUOTE_TEXT_SX}>
                    {feedback.quote}
                  </Typography>
                </Box>

                <Box sx={CARD_FOOTER_SX}>
                  <Divider sx={DIVIDER_SX} />
                  <Typography sx={AUTHOR_SX}>
                    {feedback.author}
                  </Typography>
                  <Box sx={SAMPLE_BADGE_SX}>Sample</Box>
                </Box>
              </Box>
            ))}
          </Box>
        )}
      </SectionWrap>
    </Section>
  );
};
