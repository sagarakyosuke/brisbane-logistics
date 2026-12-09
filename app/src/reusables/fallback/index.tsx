import { Box, Button, Container, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { ErrorOutlineRounded, RefreshRounded } from '@mui/icons-material';
import { useId } from 'react';

import { palette } from '@/utilities/themes';

import type { FallbackState } from './use-fallback';

/* =====================================================================
 * Types
 * ===================================================================== */

export interface FallbackProps extends FallbackState {
  className?: string;
}

/* =====================================================================
 * Animations
 * ===================================================================== */

const ANIMATIONS = `
  @keyframes gearCW  { from { transform: rotate(0deg); }   to { transform: rotate(360deg); } }
  @keyframes gearCCW { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }

  @media (prefers-reduced-motion: reduce) {
    .fallback-gear { animation: none !important; }
  }
`;

/* =====================================================================
 * Gear geometry — single source of truth
 * ===================================================================== */

const MODULE = 3.2; // small teeth = more of them, less spiky

interface GearSpec {
  teeth: number;
  color: string;
  opacity: number;
  direction: 'cw' | 'ccw';
  duration: number;
}

const GEAR_SPECS: Record<'main' | 'small' | 'accent', GearSpec> = {
  main: {
    teeth: 24,
    color: palette.navy,
    opacity: 0.9,
    direction: 'cw',
    duration: 22,
  },
  small: {
    teeth: 16,
    color: palette.orange,
    opacity: 0.95,
    direction: 'ccw',
    duration: 22 / (24 / 16), // ≈ 14.67s
  },
  accent: {
    teeth: 12,
    color: palette.logoBlue,
    opacity: 0.9,
    direction: 'cw',
    duration: 22 / (24 / 16) / (16 / 12), // ≈ 11s
  },
};

const pitchRadius = (teeth: number) => (teeth * MODULE) / 2;

/* =====================================================================
 * Gear path generator — rounded teeth
 * =====================================================================
 *  Each tooth is drawn with:
 *    - a quadratic Bézier tip (rounded top, no sharp point)
 *    - soft shoulder flanks
 *    - an arc fillet across the root gap
 * ===================================================================== */

function buildGearPath(teeth: number, module: number): string {
  const pitchR = (teeth * module) / 2;
  const addendum = module * 0.85; // shorter tooth = less spiky
  const dedendum = module * 1.1;
  const outerR = pitchR + addendum;
  const rootR = pitchR - dedendum;

  const toothPitch = (2 * Math.PI) / teeth;

  // Angular half-widths (radians)
  const halfAtPitch = toothPitch * 0.28;
  const halfAtTip = halfAtPitch * 0.55; // tip narrower than base
  const halfAtRoot = halfAtPitch * 1.35; // base wider than pitch

  const filletAngle = toothPitch * 0.08;
  

  const pts: string[] = [];
  const pt = (r: number, a: number) =>
    `${(Math.cos(a) * r).toFixed(3)} ${(Math.sin(a) * r).toFixed(3)}`;

  for (let i = 0; i < teeth; i++) {
    const c = i * toothPitch;

    const tipLeft = c - halfAtTip;
    const tipRight = c + halfAtTip;
    const tipCtrl = c;
    
    const baseRight = c + halfAtRoot;

    const rootRight = baseRight + filletAngle;

    if (i === 0) {
      pts.push(`M ${pt(outerR, tipLeft)}`);
    } else {
      pts.push(`L ${pt(outerR, tipLeft)}`);
    }

    // Rounded tip (quadratic Bézier bowing outward)
    pts.push(
      `Q ${pt(outerR + module * 0.15, tipCtrl)} ${pt(outerR, tipRight)}`
    );

    // Right flank with soft shoulder
    pts.push(`L ${pt(rootR + addendum * 0.2, baseRight)}`);
    pts.push(`L ${pt(rootR, rootRight)}`);

    // Root fillet arc across to next tooth
    const nextC = (i + 1) * toothPitch;
    const nextRootLeft = nextC - halfAtRoot - filletAngle;

    pts.push(
      `A ${rootR * 0.9} ${rootR * 0.9} 0 0 1 ${pt(rootR, nextRootLeft)}`
    );

    // Left flank of next tooth up to shoulder
    pts.push(`L ${pt(rootR + addendum * 0.2, nextC - halfAtRoot)}`);
  }

  pts.push('Z');
  return pts.join(' ');
}

/* =====================================================================
 * Hub — concentric rings that make the gear read as a gear
 * ===================================================================== */

const Hub = ({ color, radius }: { color: string; radius: number }) => (
  <>
    <circle r={radius * 0.52} fill={palette.mist} />
    <circle
      r={radius * 0.52}
      fill="none"
      stroke={color}
      strokeWidth={1.5}
      opacity={0.5}
    />
    <circle r={radius * 0.22} fill={color} opacity={0.7} />
  </>
);

/* =====================================================================
 * Gear train layout
 * =====================================================================
 *  Centers placed so adjacent pitch circles are tangent:
 *    distance(main, small)  = mainR  + smallR
 *    distance(small, accent) = smallR + accentR
 *  Speeds are tooth-ratio-derived so teeth stay meshed.
 *  Phase offsets put a gap where the meshing partner has a tooth.
 * ===================================================================== */

const GearTrain = () => {
  const mainR = pitchRadius(GEAR_SPECS.main.teeth);
  const smallR = pitchRadius(GEAR_SPECS.small.teeth);
  const accentR = pitchRadius(GEAR_SPECS.accent.teeth);

  const main = { x: 0, y: 0 };

  // Small gear: 210° (down-left) from main
  const a1 = (210 * Math.PI) / 180;
  const d1 = mainR + smallR;
  const small = {
    x: main.x + Math.cos(a1) * d1,
    y: main.y + Math.sin(a1) * d1,
  };

  // Accent gear: 40° (down-right) from small
  const a2 = (40 * Math.PI) / 180;
  const d2 = smallR + accentR;
  const accent = {
    x: small.x + Math.cos(a2) * d2,
    y: small.y + Math.sin(a2) * d2,
  };

  const pad = 10;
  const minX = Math.min(main.x - mainR, small.x - smallR, accent.x - accentR) - pad;
  const minY = Math.min(main.y - mainR, small.y - smallR, accent.y - accentR) - pad;
  const maxX = Math.max(main.x + mainR, small.x + smallR, accent.x + accentR) + pad;
  const maxY = Math.max(main.y + mainR, small.y + smallR, accent.y + accentR) + pad;
  const vbW = maxX - minX;
  const vbH = maxY - minY;

  // Half-tooth-pitch offsets so teeth slot into gaps at the mesh point
  const smallPhase = 180 / GEAR_SPECS.small.teeth;
  const accentPhase = 180 / GEAR_SPECS.accent.teeth;

  const uniqueId = useId().replace(/:/g, '');

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        maxWidth: 320,
        mx: 'auto',
        mb: { xs: 2, sm: 2.5, md: 3 },
      }}
    >
      <Box
        component="svg"
        viewBox={`${minX} ${minY} ${vbW} ${vbH}`}
        sx={{
          display: 'block',
          width: '100%',
          height: 'auto',
          overflow: 'visible',
        }}
        aria-hidden="true"
      >
        <defs>
          <filter
            id={`gearShadow-${uniqueId}`}
            x="-30%"
            y="-30%"
            width="160%"
            height="160%"
          >
            <feDropShadow
              dx="0"
              dy="2"
              stdDeviation="2"
              floodColor="#000"
              floodOpacity="0.1"
            />
          </filter>
        </defs>

        {/* Soft ground shadow */}
        <ellipse
          cx={(minX + maxX) / 2}
          cy={maxY - 2}
          rx={vbW * 0.42}
          ry={10}
          fill={alpha(palette.navy, 0.07)}
        />

        {/* MAIN gear — clockwise */}
        <g
          className="fallback-gear"
          style={{
            transformOrigin: `${main.x}px ${main.y}px`,
            animation: `gearCW ${GEAR_SPECS.main.duration}s linear infinite`,
            filter: `url(#gearShadow-${uniqueId})`,
          }}
        >
          <g transform={`translate(${main.x} ${main.y})`}>
            <path
              d={buildGearPath(GEAR_SPECS.main.teeth, MODULE)}
              fill={GEAR_SPECS.main.color}
              opacity={GEAR_SPECS.main.opacity}
            />
            <Hub color={GEAR_SPECS.main.color} radius={mainR} />
          </g>
        </g>

        {/* SMALL gear — counter-clockwise, phase-offset */}
        <g
          className="fallback-gear"
          style={{
            transformOrigin: `${small.x}px ${small.y}px`,
            animation: `gearCCW ${GEAR_SPECS.small.duration}s linear infinite`,
            filter: `url(#gearShadow-${uniqueId})`,
          }}
        >
          <g transform={`translate(${small.x} ${small.y}) rotate(${smallPhase})`}>
            <path
              d={buildGearPath(GEAR_SPECS.small.teeth, MODULE)}
              fill={GEAR_SPECS.small.color}
              opacity={GEAR_SPECS.small.opacity}
            />
            <Hub color={GEAR_SPECS.small.color} radius={smallR} />
          </g>
        </g>

        {/* ACCENT gear — clockwise, phase-offset */}
        <g
          className="fallback-gear"
          style={{
            transformOrigin: `${accent.x}px ${accent.y}px`,
            animation: `gearCW ${GEAR_SPECS.accent.duration}s linear infinite`,
            filter: `url(#gearShadow-${uniqueId})`,
          }}
        >
          <g
            transform={`translate(${accent.x} ${accent.y}) rotate(${accentPhase})`}
          >
            <path
              d={buildGearPath(GEAR_SPECS.accent.teeth, MODULE)}
              fill={GEAR_SPECS.accent.color}
              opacity={GEAR_SPECS.accent.opacity}
            />
            <Hub color={GEAR_SPECS.accent.color} radius={accentR} />
          </g>
        </g>
      </Box>
    </Box>
  );
};

/* =====================================================================
 * Static page styles
 * ===================================================================== */

const PAGE_SX = {
  position: 'relative',
  width: '100%',
  minWidth: 0,
  minHeight: { xs: 360, sm: 420, md: 480 },
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
  boxSizing: 'border-box',
  px: { xs: 2, sm: 3, md: 4, lg: 5 },
  py: { xs: 4, sm: 5, md: 6 },
  background: `
    radial-gradient(circle at 10% 15%, ${alpha(palette.logoSky, 0.09)} 0%, transparent 32%),
    radial-gradient(circle at 90% 85%, ${alpha(palette.orange, 0.07)} 0%, transparent 34%),
    linear-gradient(135deg, ${palette.white} 0%, ${palette.mist} 52%, ${palette.white} 100%)
  `,
};


const CONTENT_SX = {
  position: 'relative',
  zIndex: 1,
  width: '100%',
  maxWidth: 900,
  minWidth: 0,
  mx: 'auto',
  my: 'auto',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
};

const EYEBROW_SX = {
  fontSize: { xs: '0.7rem', sm: '0.75rem' },
  fontWeight: 800,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: palette.orange,
  mb: { xs: 0.75, sm: 1 },
};

const TITLE_SX = {
  width: '100%',
  fontSize: {
    xs: 'clamp(1.5rem, 5vw, 1.9rem)',
    sm: 'clamp(1.9rem, 3.5vw, 2.5rem)',
    md: '2.8rem',
  },
  fontWeight: 800,
  color: palette.navy,
  mt: 0.5,
  mb: { xs: 1, sm: 1.5 },
  lineHeight: 1.2,
};

const DESCRIPTION_SX = {
  width: '100%',
  maxWidth: { xs: '100%', md: 650, lg: 720 },
  fontSize: {
    xs: 'clamp(0.85rem, 2.8vw, 0.95rem)',
    sm: '1rem',
    md: '1.05rem',
  },
  color: palette.muted,
  lineHeight: { xs: 1.6, sm: 1.75, md: 1.8 },
  mb: { xs: 2.5, sm: 3, md: 3.5 },
  px: { xs: 0.5, sm: 1 },
};

const ACTIONS_SX = {
  width: '100%',
  maxWidth: { xs: 390, sm: 500, md: 560 },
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
  transition:
    'background-color 160ms ease, color 160ms ease, border-color 160ms ease, transform 160ms ease, box-shadow 160ms ease',
  '&:active': { transform: 'translateY(1px)' },
  '&:focus-visible': {
    outline: `2px solid ${palette.orange}`,
    outlineOffset: 2,
  },
};

const PRIMARY_BUTTON_SX = {
  ...BUTTON_SX,
  bgcolor: palette.orange,
  color: palette.white,
  boxShadow: 'none',
  '&:hover': {
    bgcolor: palette.orange2,
    boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
    transform: 'translateY(-1px)',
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

const Fallback = ({
  type,
  icon,
  eyebrow,
  title,
  description,
  actionLabel,
  onAction,
  secondaryAction,
  className,
}: FallbackProps) => {
  const isError = type === 'error';

  return (
    <Box className={className} sx={PAGE_SX}>
      <style>{ANIMATIONS}</style>

      {/* Decorative blobs */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          width: { xs: 150, sm: 220, md: 300 },
          height: { xs: 150, sm: 220, md: 300 },
          borderRadius: '50%',
          bgcolor: alpha(palette.navy, 0.04),
          top: { xs: '-75px', sm: '-110px', md: '-150px' },
          left: { xs: '-75px', sm: '-110px', md: '-150px' },
          pointerEvents: 'none',
          filter: 'blur(2px)',
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          width: { xs: 180, sm: 260, md: 360 },
          height: { xs: 180, sm: 260, md: 360 },
          borderRadius: '50%',
          bgcolor: alpha(palette.orange, 0.06),
          right: { xs: '-90px', sm: '-130px', md: '-180px' },
          bottom: { xs: '-90px', sm: '-130px', md: '-180px' },
          pointerEvents: 'none',
          filter: 'blur(2px)',
        }}
      />

      <Container
        maxWidth={false}
        disableGutters
        sx={{
          width: '100%',
          maxWidth: '100%',
          minWidth: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mx: 'auto',
        }}
      >
        <Box sx={CONTENT_SX}>
          {isError ? (
            <Box
              sx={{
                width: { xs: 180, sm: 220, md: 260 },
                height: { xs: 170, sm: 205, md: 240 },
                display: 'grid',
                placeItems: 'center',
                mb: { xs: 2, sm: 2.5, md: 3 },
              }}
            >
              {icon ?? (
                <ErrorOutlineRounded
                  sx={{
                    fontSize: { xs: 76, sm: 94, md: 110 },
                    color: palette.orange,
                  }}
                />
              )}
            </Box>
          ) : (
            <GearTrain />
          )}

          {eyebrow && (
            <Typography component="p" sx={EYEBROW_SX}>
              {eyebrow}
            </Typography>
          )}

          <Typography component="h2" sx={TITLE_SX}>
            {title}
          </Typography>

          <Typography sx={DESCRIPTION_SX}>{description}</Typography>

          {(onAction || secondaryAction) && (
            <Box sx={ACTIONS_SX}>
              {secondaryAction && (
                <Button
                  fullWidth
                  variant="outlined"
                  onClick={secondaryAction.onClick}
                  sx={SECONDARY_BUTTON_SX}
                >
                  {secondaryAction.label}
                </Button>
              )}
              {onAction && (
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<RefreshRounded />}
                  onClick={onAction}
                  sx={PRIMARY_BUTTON_SX}
                >
                  {actionLabel ?? 'Try Again'}
                </Button>
              )}
            </Box>
          )}

          <Typography
            sx={{
              mt: { xs: 3, sm: 4 },
              fontSize: { xs: '0.68rem', sm: '0.75rem' },
              color: palette.muted,
              letterSpacing: '0.02em',
            }}
          >
            Brisbane Logistics
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Fallback;