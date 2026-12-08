
import { createElement, type ElementType } from 'react';
import { Box, Typography, Button, Skeleton, type SxProps, type Theme } from '@mui/material';
import {
  ArrowForward,
  Chat,
  Shield,
  VerifiedUser,
  People,
  Refresh,
  MessageOutlined,
} from '@mui/icons-material';
import { Link } from 'react-router';
import { Section, SectionWrap, SectionEyebrow } from '@/components/sections';
import { palette } from '@/utilities/themes';
import { useGetWhyClientsStayQuery } from '@/utilities/hooks/api';
import type { WhyClientValue } from '@/utilities/data/case-studies/client-testimonials/why-clients-stay-with-us';

/* =====================================================================
 * Icon Mapping
 * ===================================================================== */

const ICONS: Record<string, ElementType> = {
  chat: Chat,
  verified_user: VerifiedUser,
  people: People,
  shield: Shield,
};

const getIcon = (key: string) => ICONS[key] || Chat;

/* =====================================================================
 * Static Styles
 * ===================================================================== */

const GRID_SX: SxProps<Theme> = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
  gap: 4,
  mb: 8,
};

const CARD_SX: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  bgcolor: palette.white,
  p: 4,
  borderRadius: '16px',
  border: `1px solid ${palette.line}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-6px)',
    boxShadow: '0 20px 40px -12px rgba(18,26,87,0.12)',
    borderColor: palette.orange,
  },
};

const ICON_BOX_SX: SxProps<Theme> = {
  width: 56,
  height: 56,
  borderRadius: '16px',
  bgcolor: palette.peach,
  color: palette.orange,
  display: 'grid',
  placeItems: 'center',
  mb: 3,
};

const VALUE_TITLE_SX: SxProps<Theme> = {
  fontSize: '1.15rem',
  fontWeight: 800,
  color: palette.navy,
  mb: 1,
};

const VALUE_DESC_SX: SxProps<Theme> = {
  fontSize: '0.95rem',
  color: palette.muted,
  lineHeight: 1.6,
};

const CTA_WRAP_SX: SxProps<Theme> = {
  bgcolor: palette.navy,
  borderRadius: '20px',
  p: { xs: 4, md: 6 },
  display: 'flex',
  flexDirection: { xs: 'column', md: 'row' },
  alignItems: { xs: 'flex-start', md: 'center' },
  justifyContent: 'space-between',
  gap: 4,
};

const CTA_TEXT_WRAP_SX: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  gap: 1,
  maxWidth: '60ch',
};

const CTA_ICON_WRAP_SX: SxProps<Theme> = {
  color: palette.orange,
  mb: 1,
};

const CTA_TITLE_SX: SxProps<Theme> = {
  fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
  fontWeight: 800,
  color: palette.white,
  lineHeight: 1.2,
};

const CTA_DESC_SX: SxProps<Theme> = {
  fontSize: '1rem',
  color: palette.mist,
  lineHeight: 1.6,
};

const CTA_LINK_SX: SxProps<Theme> = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 1,
  fontWeight: 700,
  fontSize: '1rem',
  color: palette.navy,
  bgcolor: palette.orange,
  px: 3,
  py: 1.5,
  borderRadius: '999px',
  textDecoration: 'none',
  transition: 'all 0.2s ease',
  flexShrink: 0,
  '&:hover': {
    bgcolor: palette.white,
  },
};

const FALLBACK_WRAP_SX: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  py: { xs: 7, md: 10 },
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

const FALLBACK_DESC_SX: SxProps<Theme> = {
  color: palette.muted,
  fontSize: '1rem',
  lineHeight: 1.7,
  maxWidth: 480,
};

const FALLBACK_BUTTON_SX: SxProps<Theme> = {
  mt: 1,
  textTransform: 'none',
  fontWeight: 700,
};

/* =====================================================================
 * Component
 * ===================================================================== */

export const WhyClientsStayWithUsSection = () => {
  const {
    data: response = [],
    isLoading,
    isError,
    refetch,
  } = useGetWhyClientsStayQuery();

  const values: WhyClientValue[] = response;

  /* ── Loading ───────────────────────────────────────────────────── */

  if (isLoading) {
    return (
      <Section skipAlternate={false}>
        <SectionWrap>
          <Box sx={{ mb: 6 }}>
            <Skeleton variant="text" width={260} height={28} />
            <Skeleton variant="text" width="70%" height={52} />
          </Box>

          <Box sx={GRID_SX}>
            {[1, 2, 3].map((item) => (
              <Box key={item} sx={CARD_SX}>
                <Skeleton variant="rounded" width={56} height={56} />
                <Skeleton variant="text" width="70%" height={30} />
                <Skeleton variant="text" width="100%" />
                <Skeleton variant="text" width="85%" />
              </Box>
            ))}
          </Box>

          <Box sx={CTA_WRAP_SX}>
            <Box sx={{ width: '100%' }}>
              <Skeleton variant="text" width="65%" height={40} />
              <Skeleton variant="text" width="85%" height={28} />
            </Box>
            <Skeleton variant="rounded" width={160} height={48} />
          </Box>
        </SectionWrap>
      </Section>
    );
  }

  /* ── Error ─────────────────────────────────────────────────────── */

  if (isError) {
    return (
      <Section skipAlternate={false}>
        <SectionWrap>
          <Box sx={FALLBACK_WRAP_SX}>
            <Box sx={FALLBACK_ICON_SX}>
              <Refresh sx={{ fontSize: 32 }} />
            </Box>

            <Typography component="h2" sx={FALLBACK_TITLE_SX}>
              Unable to load client values.
            </Typography>

            <Typography sx={FALLBACK_DESC_SX}>
              We couldn't load the information at the moment. Please try again.
            </Typography>

            <Button
              variant="outlined"
              startIcon={<Refresh />}
              onClick={() => refetch()}
              sx={FALLBACK_BUTTON_SX}
            >
              Try again
            </Button>
          </Box>
        </SectionWrap>
      </Section>
    );
  }

  /* ── Empty ─────────────────────────────────────────────────────── */

  if (values.length === 0) {
    return (
      <Section skipAlternate={false}>
        <SectionWrap>
          <Box sx={FALLBACK_WRAP_SX}>
            <Box sx={FALLBACK_ICON_SX}>
              <MessageOutlined sx={{ fontSize: 32 }} />
            </Box>

            <Typography component="h2" sx={FALLBACK_TITLE_SX}>
              What makes our clients stay?
            </Typography>

            <Typography sx={FALLBACK_DESC_SX}>
              We're preparing the information about how we support our clients. Please check back
              soon.
            </Typography>
          </Box>
        </SectionWrap>
      </Section>
    );
  }

  /* ── Success ───────────────────────────────────────────────────── */

  return (
    <Section skipAlternate={false}>
      <SectionWrap>
        <Box sx={{ mb: 6 }}>
          <SectionEyebrow>Why our clients stay with us</SectionEyebrow>

          <Typography
            component="h2"
            sx={{
              fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
              fontWeight: 800,
              color: palette.navy,
              mt: 1.5,
            }}
          >
            Direct communication, careful handling and a team you know.
          </Typography>
        </Box>

        <Box sx={GRID_SX}>
          {values.map((value) => (
            <Box key={value.id} sx={CARD_SX}>
              <Box sx={ICON_BOX_SX}>
                {createElement(getIcon(value.iconKey), {
                  sx: { fontSize: 28 },
                })}
              </Box>

              <Typography component="h3" sx={VALUE_TITLE_SX}>
                {value.title}
              </Typography>

              <Typography sx={VALUE_DESC_SX}>{value.description}</Typography>
            </Box>
          ))}
        </Box>

        <Box sx={CTA_WRAP_SX}>
          <Box sx={CTA_TEXT_WRAP_SX}>
            <Box sx={CTA_ICON_WRAP_SX}>
              {createElement(getIcon('chat'), {
                sx: { fontSize: 32 },
              })}
            </Box>

            <Typography component="h3" sx={CTA_TITLE_SX}>
              See the work behind the feedback
            </Typography>

            <Typography sx={CTA_DESC_SX}>
              Read how we handle real logistics challenges.
            </Typography>
          </Box>

          <Box component={Link} to="/contact" sx={CTA_LINK_SX}>
            Talk to the team
            <ArrowForward sx={{ fontSize: 18 }} />
          </Box>
        </Box>
      </SectionWrap>
    </Section>
  );
};
