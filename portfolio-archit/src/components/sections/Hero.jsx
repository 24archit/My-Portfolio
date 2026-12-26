import React from 'react';
import { Box, Container, Typography, Button, Stack, IconButton } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { GitHub, LinkedIn, Email, East } from '@mui/icons-material';
import { motion, useReducedMotion } from 'framer-motion';
import { COLORS, METALLIC } from '../../styles/theme';
import { Counter } from '../ui/Counter';
import { Stage } from '../three/Stage';

const STATS = [
  { value: 1900, prefix: '',     suffix: '+',   label: 'LeetCode Rating',  sub: 'Top 4% Globally' },
  { value: 10,   prefix: 'AIR ', suffix: '',    label: "Naukri EROH'26",   sub: 'Top 0.01% of 130,000+ · Campus Scholar' },
  { value: 8,    prefix: '',     suffix: '.43', label: 'CGPA at IIIT Bhubaneswar', sub: 'Computer Science, Class of 2027' },
];

const SOCIAL = [
  { icon: <GitHub />,   href: 'https://github.com/24archit',      label: 'GitHub'   },
  { icon: <LinkedIn />, href: 'https://linkedin.com/in/24archit', label: 'LinkedIn' },
  { icon: <Email />,    href: 'mailto:architmishra016@gmail.com', label: 'Email'    },
];

export const Hero = () => {
  const reduce = useReducedMotion();

  return (
    <Box
      id="hero"
      component="section"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        bgcolor: COLORS.black,
        position: 'relative',
        overflow: 'hidden',
        pt: { xs: 11, md: 12 },
        pb: { xs: 8, md: 8 },
      }}
    >
      {/* Background glows */}
      <Box sx={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
        background: `
          radial-gradient(ellipse 60% 40% at 70% 20%, rgba(10,132,255,0.12) 0%, transparent 60%),
          radial-gradient(ellipse 50% 35% at 20% 80%, rgba(94,92,230,0.09) 0%, transparent 55%)
        `,
      }} />

      {/* Faint grid overlay */}
      <Box sx={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
      }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={reduce ? {} : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* LinkedIn Cover Banner + Overlapping Floating Portrait */}
          <Box sx={{ position: 'relative', mb: { xs: 8, sm: 9, md: 10 } }}>
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                borderRadius: { xs: '20px', md: '28px' },
                overflow: 'hidden',
                border: `1px solid ${alpha(COLORS.blue, 0.24)}`,
                boxShadow: `0 20px 60px rgba(0,0,0,0.65), 0 0 50px ${alpha(COLORS.blue, 0.1)}`,
                bgcolor: '#03060E',
              }}
            >
              <Box sx={{ position: 'relative', height: { xs: 150, sm: 200, md: 260 }, background: `radial-gradient(ellipse 55% 90% at 38% 50%, ${alpha(COLORS.blue, 0.2)}, transparent 70%)` }}>
                <Stage scene="ribbon" style={{ position: 'absolute', inset: 0 }} />
                <Box sx={{
                  position: 'absolute', inset: 0, pointerEvents: 'none',
                  background: 'linear-gradient(to left, rgba(0,2,14,0.72) 0%, rgba(0,2,14,0.5) 38%, transparent 62%)',
                }} />
                <Box sx={{
                  position: 'absolute', right: { xs: 20, sm: 40, md: 64 }, top: '50%',
                  transform: 'translateY(-50%)', color: '#fff',
                }}>
                  <Typography component="p" sx={{ color: 'inherit', fontSize: { xs: '1.25rem', sm: '2rem', md: '2.75rem' }, fontWeight: 300, lineHeight: 1.12, letterSpacing: '-0.02em' }}>
                    Building Skills
                    <Box component="strong" sx={{ display: 'block', fontWeight: 700 }}>Building Success</Box>
                  </Typography>
                  <Typography component="a" href="mailto:architmishra016@gmail.com" sx={{ display: 'inline-block', mt: { xs: 0.5, md: 1.5 }, color: COLORS.silverLight, fontSize: { xs: '0.75rem', md: '0.9375rem' }, fontWeight: 500, textDecoration: 'none', '&:hover': { color: '#fff' } }}>
                    architmishra016@gmail.com
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Overlapping Floating Avatar on Bottom-Left */}
            <Box
              sx={{
                position: 'absolute',
                left: { xs: 20, sm: 32, md: 40 },
                bottom: { xs: -48, sm: -58, md: -66 },
                zIndex: 2,
              }}
            >
              <motion.div
                animate={reduce ? {} : { y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Box
                  sx={{
                    width: { xs: 104, sm: 126, md: 144 },
                    height: { xs: 104, sm: 126, md: 144 },
                    borderRadius: { xs: '24px', md: '30px' },
                    p: '4px',
                    background: `linear-gradient(145deg, rgba(255,255,255,0.24), ${alpha(COLORS.blue, 0.45)} 60%, ${alpha(COLORS.accent, 0.45)})`,
                    boxShadow: `0 18px 45px rgba(0,0,0,0.8), 0 0 28px ${alpha(COLORS.blue, 0.25)}`,
                  }}
                >
                  <Box
                    component="img"
                    src="/profile-photo.jpg"
                    alt="Archit Mishra"
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 20%',
                      borderRadius: { xs: '20px', md: '26px' },
                      display: 'block',
                      bgcolor: '#0A0A0C',
                    }}
                  />
                </Box>
              </motion.div>
            </Box>
          </Box>

          {/* Identity + Intro */}
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', md: 'flex-end' }}
            spacing={4}
            sx={{ mb: 5 }}
          >
            <Box sx={{ maxWidth: 640 }}>
              {/* Status badge */}
              <Box sx={{
                display: 'inline-flex', alignItems: 'center', gap: 1, mb: 2.5,
                px: 2, py: 0.75, borderRadius: '980px',
                background: 'rgba(255,255,255,0.05)',
                border: `1px solid ${COLORS.border}`,
                backdropFilter: 'blur(10px)',
              }}>
                <Box sx={{
                  width: 6, height: 6, borderRadius: '50%', bgcolor: COLORS.green,
                  boxShadow: `0 0 8px ${COLORS.green}`,
                  animation: 'pulse 2s ease-in-out infinite',
                  '@keyframes pulse': {
                    '0%, 100%': { boxShadow: `0 0 6px ${COLORS.green}` },
                    '50%': { boxShadow: `0 0 14px ${COLORS.green}` },
                  },
                }} />
                <Typography sx={{ fontSize: '0.8125rem', fontWeight: 500, color: COLORS.silverLight, letterSpacing: '0.005em' }}>
                  Open to SWE &amp; AI Engineering Roles
                </Typography>
              </Box>

              {/* Headline */}
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.75rem', sm: '3.75rem', md: '4.75rem' },
                  color: '#FFFFFF',
                  mb: 2,
                  lineHeight: 1.0,
                }}
              >
                Archit{' '}
                <Box
                  component="span"
                  sx={{
                    background: METALLIC,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Mishra
                </Box>
                .
              </Typography>

              <Typography
                variant="body1"
                sx={{ color: COLORS.silver, fontSize: { xs: '1rem', md: '1.125rem' }, lineHeight: 1.65 }}
              >
                B.Tech CSE &apos;27 at IIIT Bhubaneswar. Engineering scalable full-stack systems and production-grade AI.
              </Typography>
            </Box>

            {/* CTAs */}
            <Stack direction="row" spacing={1.5} useFlexGap alignItems="center" flexWrap="wrap" sx={{ flexShrink: 0 }}>
              <Button
                component="a"
                href="#projects"
                variant="contained"
                size="large"
                endIcon={<East />}
                sx={{ px: 3.25, py: 1.3, fontSize: '0.9375rem' }}
              >
                View Projects
              </Button>
              <Button
                component="a"
                href="#achievements"
                variant="outlined"
                size="large"
                sx={{ px: 3.25, py: 1.3, fontSize: '0.9375rem' }}
              >
                Honors &amp; Certs
              </Button>
              <Stack direction="row" spacing={1}>
                {SOCIAL.map(({ icon, href, label }) => (
                  <IconButton
                    key={label}
                    component="a"
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    aria-label={label}
                    sx={{
                      width: 40, height: 40,
                      color: COLORS.silver,
                      background: 'rgba(255,255,255,0.05)',
                      border: `1px solid ${COLORS.border}`,
                      backdropFilter: 'blur(8px)',
                      '&:hover': { color: '#fff', background: 'rgba(255,255,255,0.1)', borderColor: COLORS.borderHover },
                    }}
                  >
                    {icon}
                  </IconButton>
                ))}
              </Stack>
            </Stack>
          </Stack>

          {/* Stats row */}
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
            borderTop: `1px solid ${COLORS.border}`,
            pt: 4,
            gap: { xs: 3, sm: 0 },
          }}>
            {STATS.map((s, i) => (
              <Box
                key={i}
                sx={{
                  pr: { sm: 4 },
                  pl: { sm: i > 0 ? 4 : 0 },
                  borderRight: { sm: i < 2 ? `1px solid ${COLORS.border}` : 'none' },
                }}
              >
                <Typography variant="h3" sx={{
                  fontWeight: 700,
                  fontSize: { xs: '2rem', md: '2.25rem' },
                  color: '#FFFFFF',
                  lineHeight: 1,
                  mb: 0.5,
                }}>
                  <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, color: COLORS.silverLight, mb: 0.25 }}>{s.label}</Typography>
                <Typography variant="caption" sx={{ color: COLORS.silverDark, display: 'block', lineHeight: 1.4 }}>{s.sub}</Typography>
              </Box>
            ))}
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};
