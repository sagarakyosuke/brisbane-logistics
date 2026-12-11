import { Box, Button, Skeleton, Typography, type SxProps, type Theme } from '@mui/material';
import { PlayArrow, MessageOutlined, Refresh } from '@mui/icons-material';
import { Section, SectionWrap, SectionEyebrow } from '@/components/sections';
import { palette } from '@/utilities/themes';
import {
  useGetSeeTheTeamQuery,
  type SeeTheTeamResponse,
} from '@/pages/about-us/our-teams/sections/api-hook';

/* =====================================================================
 * Static styles
 * ===================================================================== */

const HEADER_WRAP_SX: SxProps<Theme> = {
  mb: 5,
};

const TITLE_SX: SxProps<Theme> = {
  fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
  fontWeight: 800,
  color: palette.navy,
  lineHeight: 1.1,
  mt: 1.5,
  maxWidth: 600,
};

const GRID_SX: SxProps<Theme> = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
  gap: 4,
};

const VIDEO_CARD_SX: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
};

const VIDEO_FRAME_SX: SxProps<Theme> = {
  position: 'relative',
  width: '100%',
  aspectRatio: '16 / 9',
  borderRadius: '20px',
  overflow: 'hidden',
  bgcolor: palette.navyDeep,
  backgroundImage: `repeating-linear-gradient(-45deg, transparent, transparent 30px, rgba(255,255,255,0.04) 30px, rgba(255,255,255,0.04) 60px)`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  transition: 'transform 0.3s ease',
  '&:hover': {
    transform: 'scale(1.01)',
    '& .play-btn': {
      transform: 'scale(1.1)',
      boxShadow: '0 0 0 16px rgba(245, 130, 32, 0.2)',
    },
  },
};

const MEDIA_SX: SxProps<Theme> = {
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  border: 0,
  objectFit: 'cover',
};

const PLAY_BTN_SX: SxProps<Theme> = {
  width: 72,
  height: 72,
  borderRadius: '50%',
  bgcolor: palette.orange,
  color: palette.navy,
  display: 'grid',
  placeItems: 'center',
  transition: 'all 0.3s ease',
  boxShadow: '0 0 0 0 rgba(245, 130, 32, 0.4)',
  zIndex: 2,
};

const VIDEO_BADGE_SX: SxProps<Theme> = {
  position: 'absolute',
  bottom: 16,
  left: 16,
  bgcolor: palette.peach,
  color: palette.navy,
  border: `1px dashed ${palette.orange2}`,
  px: 1.5,
  py: 0.5,
  borderRadius: '999px',
  fontSize: '0.65rem',
  fontWeight: 800,
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  zIndex: 3,
};

const CAPTION_SX: SxProps<Theme> = {
  fontSize: '1rem',
  fontWeight: 700,
  color: palette.navy,
  textAlign: 'center',
};

/* =====================================================================
 * Fallback styles
 * ===================================================================== */

const FALLBACK_CARD_SX: SxProps<Theme> = {
  width: '100%',
  minHeight: 300,
  p: { xs: 4, md: 6 },
  border: '1px solid rgba(18, 26, 87, 0.08)',
  borderLeft: `4px solid ${palette.orange}`,
  borderRadius: '16px',
  bgcolor: '#fff',
  boxShadow: '0 20px 40px -20px rgba(18,26,87,0.08)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
};

const FALLBACK_ICON_SX: SxProps<Theme> = {
  width: 68,
  height: 68,
  borderRadius: '50%',
  bgcolor: palette.mist,
  color: palette.navy,
  display: 'grid',
  placeItems: 'center',
  mb: 3,
  '& svg': {
    fontSize: 32,
  },
};

const FALLBACK_TITLE_SX: SxProps<Theme> = {
  fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)',
  fontWeight: 800,
  color: palette.navy,
  mb: 1.5,
};

const FALLBACK_DESCRIPTION_SX: SxProps<Theme> = {
  color: 'text.secondary',
  maxWidth: 480,
  lineHeight: 1.8,
  mb: 3,
};

const RETRY_BUTTON_SX: SxProps<Theme> = {
  borderColor: palette.navy,
  color: palette.navy,
  borderRadius: '999px',
  px: 3,
  py: 1,
  fontWeight: 700,
  textTransform: 'none',
  '&:hover': {
    borderColor: palette.orange,
    bgcolor: 'rgba(245, 130, 32, 0.06)',
  },
};

/* =====================================================================
 * Loading State
 * ===================================================================== */

const TeamVideosLoading = () => (
  <>
    <Box sx={HEADER_WRAP_SX}>
      <Skeleton width={180} height={24} />
      <Skeleton
        width="90%"
        height={55}
        sx={{
          mt: 1,
          maxWidth: { xs: '90%', md: 480 },
        }}
      />
    </Box>

    <Box sx={GRID_SX}>
      {[1, 2].map((item) => (
        <Box key={item} sx={VIDEO_CARD_SX}>
          <Skeleton
            variant="rounded"
            width="100%"
            sx={{ aspectRatio: '16 / 9', borderRadius: '20px' }}
          />
          <Skeleton width="75%" height={28} sx={{ mx: 'auto' }} />
        </Box>
      ))}
    </Box>
  </>
);

/* =====================================================================
 * Error State
 * ===================================================================== */

interface FallbackProps {
  onRetry: () => void;
}

const TeamVideosError = ({ onRetry }: FallbackProps) => (
  <Box sx={FALLBACK_CARD_SX}>
    <Box sx={FALLBACK_ICON_SX}>
      <Refresh />
    </Box>

    <Typography component="h3" sx={FALLBACK_TITLE_SX}>
      Unable to load our team videos.
    </Typography>

    <Typography sx={FALLBACK_DESCRIPTION_SX}>
      Something went wrong while loading our team videos. Please try again in a moment.
    </Typography>

    <Button variant="outlined" startIcon={<Refresh />} onClick={onRetry} sx={RETRY_BUTTON_SX}>
      Try Again
    </Button>
  </Box>
);

/* =====================================================================
 * Empty State
 * ===================================================================== */

const TeamVideosEmpty = () => (
  <Box sx={FALLBACK_CARD_SX}>
    <Box sx={FALLBACK_ICON_SX}>
      <MessageOutlined />
    </Box>

    <Typography component="h3" sx={FALLBACK_TITLE_SX}>
      Our team videos are coming soon.
    </Typography>

    <Typography sx={FALLBACK_DESCRIPTION_SX}>
      We're preparing a closer look at our people and daily operations. Check back soon to see our
      team in action.
    </Typography>

    <Typography
      sx={{
        color: palette.orange,
        fontSize: '0.7rem',
        fontWeight: 800,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
      }}
    >
      See The Team At Work
    </Typography>
  </Box>
);

/* =====================================================================
 * Content
 * ===================================================================== */

interface TeamVideosContentProps {
  data: SeeTheTeamResponse;
}

const TeamVideosContent = ({ data }: TeamVideosContentProps) => (
  <>
    <Box sx={HEADER_WRAP_SX}>
      <SectionEyebrow>{data.eyebrow}</SectionEyebrow>

      <Typography component="h2" sx={TITLE_SX}>
        {data.title}
      </Typography>
    </Box>

    {data.videos.length > 0 ? (
      <Box sx={GRID_SX}>
        {data.videos.map((video) => {
          const isDirectFile = video.videoUrl?.match(/\.(mp4|webm|ogg)$/i);

          return (
            <Box key={video.id} sx={VIDEO_CARD_SX}>
              <Box sx={VIDEO_FRAME_SX}>
                {video.videoUrl && isDirectFile ? (
                  <Box component="video" src={video.videoUrl} controls sx={MEDIA_SX} />
                ) : (
                  <>
                    <Box className="play-btn" sx={PLAY_BTN_SX}>
                      <PlayArrow sx={{ fontSize: 36 }} />
                    </Box>

                    <Box sx={VIDEO_BADGE_SX}>
                      {video.videoUrl
                        ? 'Embedded video temporarily disabled'
                        : 'Video to be supplied'}
                    </Box>
                  </>
                )}
              </Box>

              <Typography component="h3" sx={CAPTION_SX}>
                {video.title}
              </Typography>
            </Box>
            // <Box key={video.id} sx={VIDEO_CARD_SX}>
            //   <Box sx={VIDEO_FRAME_SX}>
            //     {video.videoUrl ? (
            //       isDirectFile ? (
            //         <Box component="video" src={video.videoUrl} controls sx={MEDIA_SX} />
            //       ) : (
            //         <Box
            //           component="iframe"
            //           src={video.videoUrl}
            //           title={video.title}
            //           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            //           allowFullScreen
            //           sx={MEDIA_SX}
            //         />
            //       )
            //     ) : (
            //       <>
            //         <Box className="play-btn" sx={PLAY_BTN_SX}>
            //           <PlayArrow sx={{ fontSize: 36 }} />
            //         </Box>

            //         <Box sx={VIDEO_BADGE_SX}>Video to be supplied</Box>
            //       </>
            //     )}
            //   </Box>

            //   <Typography component="h3" sx={CAPTION_SX}>
            //     {video.title}
            //   </Typography>
            // </Box>
          );
        })}
      </Box>
    ) : (
      <TeamVideosEmpty />
    )}
  </>
);

/* =====================================================================
 * Component
 * ===================================================================== */

export const SeeTheTeamAtWorkSection = () => {
  const { data, isLoading, isError, refetch } = useGetSeeTheTeamQuery();

  return (
    <Section skipAlternate={false}>
      <SectionWrap>
        {/* Loading State */}
        {isLoading && <TeamVideosLoading />}

        {/* Error State */}
        {!isLoading && isError && <TeamVideosError onRetry={() => refetch()} />}

        {/* Content and Empty State */}
        {!isLoading && !isError && data && <TeamVideosContent data={data} />}

        {/* Empty API Response */}
        {!isLoading && !isError && !data && <TeamVideosEmpty />}
      </SectionWrap>
    </Section>
  );
};
