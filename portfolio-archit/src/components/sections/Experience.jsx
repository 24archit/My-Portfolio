import React from 'react';
import { Box, Container, Typography, Stack, Chip, Grid } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { motion } from 'framer-motion';
import { COLORS } from '../../styles/theme';
import { Tilt } from '../ui/Tilt';

const EXPERIENCE = [
  {
    role: 'Technical Contributor & Project Intern',
    company: 'IIIT Bhubaneswar & OCAC',
    type: 'Engineering',
    date: 'Mar 2026 – Jul 2026',
    desc: 'Architected an AI-based cattle biometric system with split GPU/CPU VMs and scaled its CV pipeline to a 1000+ unit State Data Center pilot (88% → 97% accuracy).',
    color: COLORS.accent,
    logos: [
      { src: '/logo-iiit-bhubaneswar.png', alt: 'IIIT Bhubaneswar logo', wide: false },
      { src: '/logo-ocac.png', alt: 'OCAC — Odisha Computer Application Centre logo', wide: true },
    ],
    current: false,
  },
  {
    role: 'Freelance Software Engineer',
    company: 'Canopux (Freelance Company)',
    type: 'Freelance',
    date: 'May 2025 – Jun 2026',
    desc: 'Delivered production logistics APIs, cross-platform e-commerce apps, multi-tier JWT EdTech portals, and SEO analytics platforms.',
    color: COLORS.gold,
    logos: [
      { src: '/logo-canopux.webp', alt: 'Canopux logo', wide: true },
    ],
    current: false,
  },
  {
    role: 'Placement Coordinator',
    company: 'Training & Placement Cell, IIIT Bhubaneswar',
    type: 'Leadership',
    date: 'Feb 2026 – Present',
    desc: 'Coordinate campus recruitment drives, scheduling, corporate outreach, and placement/internship logistics.',
    color: COLORS.blue,
    logos: [
      { src: '/logo-iiit-bhubaneswar.png', alt: 'IIIT Bhubaneswar logo', wide: false },
    ],
    current: true,
  },
];

export const Experience = () => (
  <Box id="experience" component="section" sx={{ py: { xs: 5, md: 7 }, bgcolor: COLORS.surface }}>
    <Container maxWidth="lg">
      <Box sx={{ mb: 7 }}>
        <Typography variant="overline" sx={{ color: COLORS.silver, mb: 1.5, display: 'block' }}>
          Work History
        </Typography>
        <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, color: '#fff' }}>
          Experience
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {EXPERIENCE.map((item, i) => (
          <Grid size={{ xs: 12, md: 4 }} key={item.role}>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ height: '100%' }}
            ><Tilt>
              <Box
                sx={{
                  height: '100%',
                  background: '#050505',
                  border: `1px solid rgba(255,255,255,0.05)`,
                  borderRadius: '24px',
                  p: { xs: 3.5, md: 4 },
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform 0.35s ease, border-color 0.35s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: alpha(item.color, 0.35),
                  },
                }}
              >
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background: `radial-gradient(circle at top right, ${alpha(item.color, 0.12)} 0%, transparent 70%)`,
                    pointerEvents: 'none',
                  }}
                />

                <Box sx={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" gap={1.5} sx={{ mb: 3 }}>
                    <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
                      {item.logos.map((logo) => (
                        <Box
                          key={logo.src}
                          sx={{
                            height: 46,
                            width: logo.wide ? 'auto' : 46,
                            minWidth: logo.wide ? 88 : 46,
                            maxWidth: logo.wide ? 140 : 46,
                            px: logo.wide ? 1.25 : '4px',
                            py: logo.wide ? '6px' : '4px',
                            borderRadius: '13px',
                            flexShrink: 0,
                            bgcolor: '#FFFFFF',
                            border: `1px solid ${alpha(item.color, 0.35)}`,
                            boxShadow: `0 6px 18px ${alpha(item.color, 0.16)}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            overflow: 'hidden',
                          }}
                        >
                          <Box
                            component="img"
                            src={logo.src}
                            alt={logo.alt}
                            sx={{
                              maxHeight: '100%',
                              maxWidth: '100%',
                              height: logo.wide ? 'auto' : '100%',
                              width: logo.wide ? 'auto' : '100%',
                              objectFit: 'contain',
                              display: 'block',
                            }}
                          />
                        </Box>
                      ))}
                    </Stack>

                    <Stack alignItems="flex-end" spacing={0.75}>
                      <Chip
                        label={item.type}
                        size="small"
                        sx={{
                          background: alpha(item.color, 0.1),
                          color: item.color,
                          fontWeight: 700,
                          fontSize: '0.75rem',
                          border: `1px solid ${alpha(item.color, 0.2)}`,
                        }}
                      />
                      {item.current && (
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.5,
                            px: 1.25,
                            py: 0.25,
                            borderRadius: '980px',
                            background: alpha(COLORS.green, 0.12),
                            border: `1px solid ${alpha(COLORS.green, 0.25)}`,
                          }}
                        >
                          <Box sx={{ width: 5, height: 5, borderRadius: '50%', bgcolor: COLORS.green }} />
                          <Typography sx={{ fontSize: '0.6875rem', fontWeight: 600, color: COLORS.green }}>Active</Typography>
                        </Box>
                      )}
                    </Stack>
                  </Stack>

                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff', fontSize: '1.1875rem', mb: 0.5 }}>
                    {item.role}
                  </Typography>
                  <Typography variant="body2" sx={{ color: item.color, fontWeight: 600, mb: 2, fontSize: '0.875rem' }}>
                    {item.company}
                  </Typography>

                  <Typography variant="body2" sx={{ color: COLORS.silver, lineHeight: 1.65, flexGrow: 1, mb: 3, fontSize: '0.9rem' }}>
                    {item.desc}
                  </Typography>

                  <Typography
                    variant="caption"
                    sx={{
                      color: COLORS.silverDark,
                      fontWeight: 600,
                      letterSpacing: '0.05em',
                      mt: 'auto',
                      display: 'block',
                      fontFamily: '"Fira Code", monospace',
                    }}
                  >
                    {item.date.toUpperCase()}
                  </Typography>
                </Box>
              </Box>
            </Tilt></motion.div>
          </Grid>
        ))}
      </Grid>
    </Container>
  </Box>
);
