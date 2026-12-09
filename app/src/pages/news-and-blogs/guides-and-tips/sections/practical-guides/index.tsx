
import { useState } from 'react';

import { Box, Typography, Button, Skeleton, type SxProps, type Theme } from '@mui/material';

import { Close, MenuBook, Refresh } from '@mui/icons-material';

import { Section, SectionWrap } from '@/components/sections';
import { palette } from '@/utilities/themes';

import { useGetPracticalGuidesQuery } from '@/utilities/hooks/api';

import type { PracticalGuideItem } from '@/utilities/data/news-and-blogs/guides-and-tips/practical-guides';

// ----------------------------------------------------------------------
// Styles
// ----------------------------------------------------------------------

const TITLE_SX: SxProps<Theme> = {
  fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
  fontWeight: 800,
  color: palette.navy,
  mb: 4,
};

const LIST_WRAPPER_SX: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
};

const ITEM_SX = (isOpen: boolean): SxProps<Theme> => ({
  bgcolor: palette.white,
  border: `1px solid ${isOpen ? palette.orange : palette.line}`,
  borderRadius: '12px',
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  boxShadow: isOpen ? '0 4px 20px -10px rgba(245, 130, 32, 0.2)' : 'none',
});

const HEADER_SX: SxProps<Theme> = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 2,
  p: { xs: 2.5, md: 3 },
  cursor: 'pointer',
};

const QUESTION_SX: SxProps<Theme> = {
  fontSize: '1.05rem',
  fontWeight: 700,
  color: palette.navy,
  lineHeight: 1.4,
};

const ICON_BTN_SX = (isOpen: boolean): SxProps<Theme> => ({
  width: 32,
  height: 32,
  borderRadius: '50%',
  bgcolor: isOpen ? palette.orange : palette.peach,
  color: isOpen ? palette.white : palette.orange,
  display: 'grid',
  placeItems: 'center',
  flexShrink: 0,
  transition: 'all 0.3s ease',
  transform: isOpen ? 'rotate(0deg)' : 'rotate(45deg)',
});

const ICON_SX: SxProps<Theme> = {
  fontSize: 18,
};

const ANSWER_WRAP_SX = (isOpen: boolean): SxProps<Theme> => ({
  display: 'grid',
  gridTemplateRows: isOpen ? '1fr' : '0fr',
  transition: 'grid-template-rows 0.3s ease',
});

const ANSWER_INNER_SX: SxProps<Theme> = {
  overflow: 'hidden',
};

const ANSWER_TEXT_SX: SxProps<Theme> = {
  p: { xs: '0 24px 24px', md: '0 32px 32px' },
  fontSize: '1rem',
  color: palette.muted,
  lineHeight: 1.6,
};

// ----------------------------------------------------------------------
// Fallback Styles
// ----------------------------------------------------------------------

const FALLBACK_CARD_SX: SxProps<Theme> = {
  minHeight: 320,
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  bgcolor: palette.white,
  border: `1px solid ${palette.line}`,
  borderLeft: `4px solid ${palette.orange}`,
  borderRadius: '16px',
  p: { xs: 4, md: 6 },
  boxShadow: '0 20px 40px -20px rgba(18,26,87,0.08)',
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
  mb: 1,
};

const FALLBACK_DESCRIPTION_SX: SxProps<Theme> = {
  color: palette.muted,
  fontSize: '1rem',
  lineHeight: 1.7,
  maxWidth: 480,
};

const FALLBACK_LABEL_SX: SxProps<Theme> = {
  color: palette.orange,
  fontSize: '0.72rem',
  fontWeight: 800,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  mb: 1.5,
};

// ----------------------------------------------------------------------
// Component
// ----------------------------------------------------------------------

export const PracticalGuidesSection = () => {
  const { data: practicalGuides, isLoading, isError, refetch } = useGetPracticalGuidesQuery();

  const practicalGuideItems: PracticalGuideItem[] = practicalGuides?.items ?? [];

  const [openId, setOpenId] = useState<string | null>(null);

  // Loading State
  if (isLoading) {
    return (
      <Section tone="default" skipAlternate>
        <SectionWrap>
          <Box sx={FALLBACK_CARD_SX}>
            <Box sx={{ width: '100%', maxWidth: 480 }}>
              <Skeleton
                variant="circular"
                width={68}
                height={68}
                sx={{ mx: 'auto', mb: 2 }}
              />

              <Skeleton
                variant="text"
                width="120px"
                height={24}
                sx={{ mx: 'auto', mb: 1 }}
              />

              <Skeleton
                variant="text"
                width="75%"
                height={42}
                sx={{ mx: 'auto', mb: 2 }}
              />

              <Skeleton
                variant="text"
                width="100%"
                height={24}
                sx={{ mx: 'auto' }}
              />

              <Skeleton
                variant="text"
                width="85%"
                height={24}
                sx={{ mx: 'auto', mb: 3 }}
              />

              <Box sx={{ ...LIST_WRAPPER_SX, mt: 2 }}>
                {[1, 2, 3].map((item) => (
                  <Box key={item} sx={ITEM_SX(false)}>
                    <Box sx={HEADER_SX}>
                      <Skeleton variant="text" width="75%" height={30} />
                      <Skeleton variant="circular" width={32} height={32} />
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </SectionWrap>
      </Section>
    );
  }

  // Error State
  if (isError) {
    return (
      <Section tone="default" skipAlternate>
        <SectionWrap>
          <Box sx={FALLBACK_CARD_SX}>
            <Box sx={FALLBACK_ICON_SX}>
              <Refresh sx={{ fontSize: 34 }} />
            </Box>

            <Typography sx={FALLBACK_LABEL_SX}>Something went wrong</Typography>

            <Typography component="h2" sx={FALLBACK_TITLE_SX}>
              Unable to load practical guides
            </Typography>

            <Typography sx={FALLBACK_DESCRIPTION_SX}>
              We couldn't load our practical guides right now. Something interrupted the request.
              Please try again in a moment.
            </Typography>

            <Button
              variant="outlined"
              startIcon={<Refresh />}
              onClick={() => refetch()}
              sx={{
                mt: 3,
                borderColor: palette.orange,
                color: palette.orange,
                borderRadius: '8px',
                px: 3,
                py: 1,
                fontWeight: 700,
                textTransform: 'none',
                '&:hover': {
                  borderColor: palette.navy,
                  color: palette.navy,
                  bgcolor: palette.mist,
                },
              }}
            >
              Try Again
            </Button>
          </Box>
        </SectionWrap>
      </Section>
    );
  }

  // Empty State
  if (!isLoading && !isError && practicalGuideItems.length === 0) {
    return (
      <Section tone="default" skipAlternate>
        <SectionWrap>
          <Box sx={FALLBACK_CARD_SX}>
            <Box sx={FALLBACK_ICON_SX}>
              <MenuBook sx={{ fontSize: 34 }} />
            </Box>

            <Typography sx={FALLBACK_LABEL_SX}>Practical Guides</Typography>

            <Typography component="h2" sx={FALLBACK_TITLE_SX}>
              Practical guides are coming soon.
            </Typography>

            <Typography sx={FALLBACK_DESCRIPTION_SX}>
              We're preparing helpful answers and practical advice to support your warehousing and
              logistics decisions. Please check back soon.
            </Typography>
          </Box>
        </SectionWrap>
      </Section>
    );
  }

  const resolvedOpenId = openId ?? practicalGuideItems[0].id;

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  // Normal Content
  return (
    <Section tone="default" skipAlternate>
      <SectionWrap>
        <Typography component="h2" sx={TITLE_SX}>
          {practicalGuides?.title}
        </Typography>

        <Box sx={LIST_WRAPPER_SX}>
          {practicalGuideItems.map((item: PracticalGuideItem) => {
            const isOpen = resolvedOpenId === item.id;

            return (
              <Box key={item.id} sx={ITEM_SX(isOpen)}>
                <Box onClick={() => toggle(item.id)} sx={HEADER_SX} role="button" tabIndex={0}>
                  <Typography sx={QUESTION_SX}>{item.question}</Typography>

                  <Box sx={ICON_BTN_SX(isOpen)}>
                    <Close sx={ICON_SX} />
                  </Box>
                </Box>

                <Box sx={ANSWER_WRAP_SX(isOpen)}>
                  <Box sx={ANSWER_INNER_SX}>
                    <Typography sx={ANSWER_TEXT_SX}>{item.answer}</Typography>
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>
      </SectionWrap>
    </Section>
  );
};
