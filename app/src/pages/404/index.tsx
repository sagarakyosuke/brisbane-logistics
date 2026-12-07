import { Box, Button, Typography } from '@mui/material';
import { ArrowBack, HomeOutlined, SearchOff } from '@mui/icons-material';
import { useNavigate } from 'react-router';

import { palette } from '@/utilities/themes';

/* =====================================================================
 * Static Styles
 * ===================================================================== */

const PAGE_SX = {
  minHeight: 'calc(100vh - 82px)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  px: 3,
  py: 5,
  bgcolor: palette.mist,
};

const CONTENT_SX = {
  width: '100%',
  maxWidth: 520,
  textAlign: 'center' as const,
  display: 'flex',
  flexDirection: 'column' as const,
  alignItems: 'center',
};

const ICON_BOX_SX = {
  width: 76,
  height: 76,
  display: 'grid',
  placeItems: 'center',
  bgcolor: palette.peach,
  color: palette.orange,
  borderRadius: '22px',
  mb: 3,
};

const ERROR_CODE_SX = {
  fontSize: { xs: '4rem', md: '5.5rem' },
  fontWeight: 900,
  color: palette.navy,
  lineHeight: 1,
  letterSpacing: '-0.06em',
};

const TITLE_SX = {
  fontSize: { xs: '1.8rem', md: '2.4rem' },
  fontWeight: 800,
  color: palette.navy,
  mt: 2,
  mb: 2,
  lineHeight: 1.2,
};

const DESCRIPTION_SX = {
  fontSize: '1rem',
  color: palette.muted,
  lineHeight: 1.8,
  maxWidth: 480,
  mb: 4,
};

const PRIMARY_BUTTON_SX = {
  bgcolor: palette.orange,
  color: palette.white,
  px: 3,
  py: 1.5,
  borderRadius: '10px',
  fontWeight: 700,
  textTransform: 'none',
  boxShadow: 'none',
  '&:hover': {
    bgcolor: palette.orange2,
    boxShadow: 'none',
  },
};

const SECONDARY_BUTTON_SX = {
  color: palette.navy,
  borderColor: palette.navy,
  px: 3,
  py: 1.5,
  borderRadius: '10px',
  fontWeight: 700,
  textTransform: 'none',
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
      <Box sx={CONTENT_SX}>
        <Box sx={ICON_BOX_SX}>
          <SearchOff sx={{ fontSize: 52 }} />
        </Box>

        <Typography component="p" sx={ERROR_CODE_SX}>
          404
        </Typography>

        <Typography component="h1" sx={TITLE_SX}>
          Page not found
        </Typography>

        <Typography sx={DESCRIPTION_SX}>
          Sorry, the page you're looking for doesn't exist, may have been moved, or is temporarily
          unavailable. Let's get you back on track.
        </Typography>

        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 2,
          }}
        >
          <Button
            variant="contained"
            startIcon={<HomeOutlined />}
            onClick={() => navigate('/')}
            sx={PRIMARY_BUTTON_SX}
          >
            Back to Home
          </Button>

          <Button
            variant="outlined"
            startIcon={<ArrowBack />}
            onClick={() => navigate(-1)}
            sx={SECONDARY_BUTTON_SX}
          >
            Go Back
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default NotFoundPage;
