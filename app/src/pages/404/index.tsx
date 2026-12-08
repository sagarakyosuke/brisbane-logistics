
import { Box, Button, Container, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import {
  ArrowBackRounded,
  HomeRounded,
  SearchOffRounded,
} from '@mui/icons-material';
import { useNavigate } from 'react-router';

import { palette } from '@/utilities/themes';

/* =====================================================================
 * Static Styles
 * ===================================================================== */

const PAGE_SX = {
  position: 'relative',
  width: '100%',
  height: 'calc(100vh - 82px)',
  '@supports (height: 100svh)': {
    height: 'calc(100svh - 82px)',
  },
  minHeight: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
  boxSizing: 'border-box',
  px: { xs: 2, sm: 3, md: 4 },
  py: { xs: 1, sm: 2, md: 3 },
  bgcolor: palette.mist,
};

const CONTENT_SX = {
  position: 'relative',
  zIndex: 1,
  width: '100%',
  maxWidth: 600,
  mx: 'auto',
  my: 'auto',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
};

const ICON_BOX_SX = {
  width: { xs: 48, sm: 58, md: 68 },
  height: { xs: 48, sm: 58, md: 68 },
  flexShrink: 0,
  display: 'grid',
  placeItems: 'center',
  bgcolor: palette.peach,
  color: palette.orange,
  borderRadius: { xs: '15px', sm: '18px', md: '20px' },
  mb: { xs: 1.5, sm: 2, md: 2.5 },
};

const ERROR_CODE_SX = {
  fontSize: {
    xs: 'clamp(3.5rem, 13vw, 4.5rem)',
    sm: 'clamp(4.5rem, 10vw, 6rem)',
    md: 'clamp(5.5rem, 8vw, 7rem)',
    lg: 'clamp(6rem, 7vw, 7.5rem)',
  },
  fontWeight: 900,
  color: palette.navy,
  lineHeight: 0.95,
  letterSpacing: '-0.065em',
};

const TITLE_SX = {
  fontSize: {
    xs: 'clamp(1.35rem, 5vw, 1.7rem)',
    sm: 'clamp(1.7rem, 3.5vw, 2.1rem)',
    md: '2.4rem',
  },
  fontWeight: 800,
  color: palette.navy,
  mt: { xs: 1, sm: 1.5, md: 2 },
  mb: { xs: 1, sm: 1.5 },
  lineHeight: 1.2,
};

const DESCRIPTION_SX = {
  width: '100%',
  maxWidth: 490,
  fontSize: {
    xs: 'clamp(0.8rem, 2.8vw, 0.9rem)',
    sm: '0.95rem',
    md: '1rem',
  },
  color: palette.muted,
  lineHeight: { xs: 1.55, sm: 1.7, md: 1.8 },
  mb: { xs: 2, sm: 2.5, md: 3 },
  px: { xs: 0.5, sm: 1 },
};

const ACTIONS_SX = {
  width: '100%',
  maxWidth: 390,
  display: 'flex',
  flexDirection: { xs: 'column-reverse', sm: 'row' },
  justifyContent: 'center',
  alignItems: 'stretch',
  gap: { xs: 1, sm: 1.5 },
};

const BUTTON_SX = {
  minHeight: { xs: 42, sm: 46 },
  flex: { xs: '1 1 auto', sm: '1 1 0' },
  px: { xs: 2, sm: 2.5 },
  py: { xs: 1, sm: 1.25 },
  borderRadius: '10px',
  fontSize: { xs: '0.82rem', sm: '0.9rem' },
  fontWeight: 700,
  textTransform: 'none',
  whiteSpace: 'nowrap',
};

const PRIMARY_BUTTON_SX = {
  ...BUTTON_SX,
  bgcolor: palette.orange,
  color: palette.white,
  boxShadow: 'none',
  '&:hover': {
    bgcolor: palette.orange2,
    boxShadow: 'none',
  },
};

const SECONDARY_BUTTON_SX = {
  ...BUTTON_SX,
  color: palette.navy,
  borderColor: palette.navy,
  '&:hover': {
    borderColor: palette.orange,
    color: palette.orange,
    bgcolor: 'transparent',
  },
};

/* =====================================================================
 * Component
 * ===================================================================== */

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <Box sx={PAGE_SX}>
      {/* Decorative Background */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          width: { xs: 150, sm: 220, md: 300 },
          height: { xs: 150, sm: 220, md: 300 },
          borderRadius: '50%',
          bgcolor: alpha(palette.navy, 0.045),
          top: { xs: '-75px', sm: '-110px', md: '-150px' },
          left: { xs: '-75px', sm: '-110px', md: '-150px' },
          pointerEvents: 'none',
        }}
      />

      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          width: { xs: 180, sm: 260, md: 360 },
          height: { xs: 180, sm: 260, md: 360 },
          borderRadius: '50%',
          bgcolor: alpha(palette.orange, 0.07),
          right: { xs: '-90px', sm: '-130px', md: '-180px' },
          bottom: { xs: '-90px', sm: '-130px', md: '-180px' },
          pointerEvents: 'none',
        }}
      />

      <Container
        maxWidth="md"
        disableGutters
        sx={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mx: 'auto',
        }}
      >
        <Box sx={CONTENT_SX}>
          <Box sx={ICON_BOX_SX}>
            <SearchOffRounded
              sx={{
                fontSize: { xs: 32, sm: 40, md: 46 },
              }}
            />
          </Box>

          <Typography component="p" sx={ERROR_CODE_SX}>
            404
          </Typography>

          <Typography component="h1" sx={TITLE_SX}>
            Page not found
          </Typography>

          <Typography sx={DESCRIPTION_SX}>
            Sorry, the page you're looking for doesn't exist, may have
            been moved, or is temporarily unavailable. Let's get you
            back on track.
          </Typography>

          <Box sx={ACTIONS_SX}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<ArrowBackRounded />}
              onClick={() => navigate(-1)}
              sx={SECONDARY_BUTTON_SX}
            >
              Go Back
            </Button>

            <Button
              fullWidth
              variant="contained"
              startIcon={<HomeRounded />}
              onClick={() => navigate('/dashboard', { replace: true })}
              sx={PRIMARY_BUTTON_SX}
            >
              Back to Dashboard
            </Button>
          </Box>

          <Typography
            sx={{
              mt: { xs: 2, sm: 2.5, md: 3 },
              fontSize: { xs: '0.68rem', sm: '0.75rem' },
              color: palette.muted,
            }}
          >
            Brisbane Logistics Admin Portal
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default NotFoundPage;
