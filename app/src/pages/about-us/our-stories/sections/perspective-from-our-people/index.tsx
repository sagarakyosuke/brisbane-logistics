import { Box, Button, Skeleton, Typography, type SxProps, type Theme } from '@mui/material';
import { FormatQuote, MessageOutlined, Refresh } from '@mui/icons-material';
import { Section, SectionWrap, SectionEyebrow } from '@/components/sections';
import { palette } from '@/utilities/themes';
import { useGetOurPerspectiveQuery } from '@/utilities/hooks/api';

/* =====================================================================
 * Static styles
 * ===================================================================== */

/* ── Main Layout ──────────────────────────────────────────────────── */

const LAYOUT_SX: SxProps<Theme> = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', md: '1fr 1.2fr' },
  gap: { xs: 6, md: 10 },
  alignItems: 'center',
};

/* ── Left Column (Image or Placeholder) ───────────────────────────── */

const MEDIA_WRAP_SX: SxProps<Theme> = {
  position: 'relative',
  width: '100%',
  aspectRatio: '4 / 5',
  maxWidth: 420,
  borderRadius: '24px',
  overflow: 'hidden',
  bgcolor: palette.navy,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  mx: { xs: 'auto', md: 0 },
};

const IMAGE_SX: SxProps<Theme> = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  display: 'block',
};

const INITIALS_CIRCLE_SX: SxProps<Theme> = {
  width: 120,
  height: 120,
  borderRadius: '50%',
  bgcolor: palette.orange,
  color: palette.navy,
  display: 'grid',
  placeItems: 'center',
  fontSize: '2.5rem',
  fontWeight: 800,
  mb: 3,
  letterSpacing: '0.02em',
};

const PHOTO_BADGE_SX: SxProps<Theme> = {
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

/* ── Right Column (Text) ───────────────────────────────────────────── */

const TEXT_COLUMN_SX: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
};

const TITLE_SX: SxProps<Theme> = {
  fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
  fontWeight: 800,
  color: palette.navy,
  lineHeight: 1.1,
  mt: 2,
  mb: 1,
  letterSpacing: '-0.02em',
};

const QUOTE_ICON_SX: SxProps<Theme> = {
  fontSize: 56,
  color: palette.orange,
  transform: 'rotate(180deg)',
  mt: 1,
  mb: 2,
};

const QUOTE_TEXT_SX: SxProps<Theme> = {
  fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)',
  fontWeight: 700,
  color: palette.muted,
  lineHeight: 1.4,
  mb: 4,
  maxWidth: 500,
};

const AUTHOR_NAME_SX: SxProps<Theme> = {
  fontSize: '1rem',
  fontWeight: 800,
  color: palette.navy,
  mb: 0.5,
};

const AUTHOR_ROLE_SX: SxProps<Theme> = {
  fontSize: '0.95rem',
  color: palette.muted,
};

/* ── Fallback Card ────────────────────────────────────────────────── */

const FALLBACK_CARD_SX: SxProps<Theme> = {
  width: '100%',
  maxWidth: 680,
  mx: 'auto',
  bgcolor: '#fff',
  border: `1px solid ${palette.line}`,
  borderLeft: `4px solid ${palette.orange}`,
  borderRadius: '16px',
  p: { xs: 4, md: 6 },
  boxShadow: '0 20px 40px -20px rgba(18,26,87,0.08)',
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
  display: 'grid',
  placeItems: 'center',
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
  color: palette.muted,
  fontSize: '0.8rem',
  fontWeight: 700,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
};

const RETRY_BUTTON_SX: SxProps<Theme> = {
  mt: 1,
  textTransform: 'none',
  fontWeight: 700,
};

/* =====================================================================
 * Loading State
 * ===================================================================== */

const PerspectiveLoading = () => (
  <Box sx={LAYOUT_SX}>
    {/* Image Skeleton */}
    <Skeleton
      variant="rounded"
      animation="wave"
      sx={{
        width: '100%',
        maxWidth: 420,
        aspectRatio: '4 / 5',
        borderRadius: '24px',
        mx: { xs: 'auto', md: 0 },
      }}
    />

    {/* Text Skeleton */}
    <Box sx={{ width: '100%' }}>
      <Skeleton variant="text" width={130} height={24} animation="wave" />

      <Skeleton variant="text" width="85%" height={58} animation="wave" sx={{ mt: 2 }} />

      <Skeleton variant="text" width="65%" height={58} animation="wave" />

      <Skeleton variant="circular" width={48} height={48} animation="wave" sx={{ mt: 2, mb: 2 }} />

      <Skeleton variant="text" width="100%" height={38} animation="wave" />

      <Skeleton variant="text" width="90%" height={38} animation="wave" sx={{ mb: 3 }} />

      <Skeleton variant="text" width={180} height={26} animation="wave" />
      <Skeleton variant="text" width={140} height={24} animation="wave" />
    </Box>
  </Box>
);

/* =====================================================================
 * Error State
 * ===================================================================== */

const PerspectiveError = ({ onRetry }: { onRetry: () => void }) => (
  <Box sx={FALLBACK_CARD_SX}>
    <Box sx={FALLBACK_ICON_SX}>
      <Refresh sx={{ fontSize: 34 }} />
    </Box>

    <Typography component="h3" sx={FALLBACK_TITLE_SX}>
      Unable to load our people&apos;s perspective.
    </Typography>

    <Typography sx={FALLBACK_DESCRIPTION_SX}>
      We couldn&apos;t retrieve this content right now. Please try again in a moment.
    </Typography>

    <Button
      variant="outlined"
      color="primary"
      startIcon={<Refresh />}
      onClick={onRetry}
      sx={RETRY_BUTTON_SX}
    >
      Try Again
    </Button>
  </Box>
);

/* =====================================================================
 * Empty State
 * ===================================================================== */

const PerspectiveEmpty = () => (
  <Box sx={FALLBACK_CARD_SX}>
    <Box sx={FALLBACK_ICON_SX}>
      <MessageOutlined sx={{ fontSize: 36 }} />
    </Box>

    <Typography component="h3" sx={FALLBACK_TITLE_SX}>
      Our people&apos;s stories are coming soon.
    </Typography>

    <Typography sx={FALLBACK_DESCRIPTION_SX}>
      We&apos;re preparing a perspective from our team to share the people and experiences behind
      Brisbane Logistics.
    </Typography>

    <Typography sx={FALLBACK_LABEL_SX}>Perspective From Our People</Typography>
  </Box>
);

/* =====================================================================
 * Content
 * ===================================================================== */

const PerspectiveContent = ({
  perspective,
}: {
  perspective: NonNullable<ReturnType<typeof useGetOurPerspectiveQuery>['data']>['perspective'];
}) => (
  <Box sx={LAYOUT_SX}>
    {/* Left Column — Image or Placeholder */}
    <Box sx={MEDIA_WRAP_SX}>
      {perspective.image ? (
        <Box component="img" src={perspective.image} alt={perspective.authorName} sx={IMAGE_SX} />
      ) : (
        <>
          <Box sx={INITIALS_CIRCLE_SX}>{perspective.initials}</Box>
          <Box sx={PHOTO_BADGE_SX}>Photo to be supplied</Box>
        </>
      )}
    </Box>

    {/* Right Column — Text */}
    <Box sx={TEXT_COLUMN_SX}>
      <SectionEyebrow>{perspective.eyebrow}</SectionEyebrow>

      <Typography component="h2" sx={TITLE_SX}>
        {perspective.title}
      </Typography>

      <FormatQuote sx={QUOTE_ICON_SX} />

      <Typography sx={QUOTE_TEXT_SX}>{perspective.quote}</Typography>

      <Typography sx={AUTHOR_NAME_SX}>{perspective.authorName}</Typography>

      <Typography sx={AUTHOR_ROLE_SX}>{perspective.authorRole}</Typography>
    </Box>
  </Box>
);

/* =====================================================================
 * Component
 * ===================================================================== */

export const PerspectiveFromOurPeopleSection = () => {
  const { data, isLoading, isError, refetch } = useGetOurPerspectiveQuery();

  const perspective = data?.perspective;

  return (
    <Section skipAlternate={false}>
      <SectionWrap>
        {/* Loading State */}
        {isLoading && <PerspectiveLoading />}

        {/* Error State */}
        {!isLoading && isError && <PerspectiveError onRetry={() => refetch()} />}

        {/* Empty State */}
        {!isLoading && !isError && !perspective && <PerspectiveEmpty />}

        {/* Content */}
        {!isLoading && !isError && perspective && <PerspectiveContent perspective={perspective} />}
      </SectionWrap>
    </Section>
  );
};
