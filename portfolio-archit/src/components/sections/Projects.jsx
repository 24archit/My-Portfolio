import React from 'react';
import { Box, Container, Typography, Grid, Stack, IconButton } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { GitHub, OpenInNew } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { COLORS } from '../../styles/theme';
import cattleLogo from '../../assets/project-cattle-biometric.png';
import sentiaLogo from '../../assets/project-sentia-ai.png';
import beatyxLogo from '../../assets/project-beatyx.png';

const PROJECTS = [
  {
    title: 'AI-Based Cattle Biometric System',
    subtitle: 'State-Scale Computer Vision & Biometric Identity Pipeline',
    buildTime: '10 Months',
    logo: cattleLogo,
    logoAlt: 'AI-Based Cattle Biometric System logo',
    replaceTitleWithLogo: false,
    desc: 'Architected a biometric cattle-identification system separating GPU inference and CPU web workloads across VMs to cut idle compute costs. Built the highly-available computer vision pipeline and backend for a 300+ unit State Data Center pilot.',
    tags: ['Python', 'PyTorch', 'OpenCV', 'Qdrant', 'REST API'],
    links: { github: null, live: null },
    accent: COLORS.accent,
    stats: [
      { label: 'Live-Farm Accuracy', value: '60% → 80%', desc: 'Neural Network Optimization' },
      { label: 'State Pilot Scale', value: '300+ Units', desc: 'State Data Center Deployed' },
      { label: 'Workload Split', value: 'GPU / CPU', desc: 'Isolated VM Architecture' },
    ],
  },
  {
    title: 'Sentia.ai',
    subtitle: 'AI CRM for E-Commerce (Amazon Dataset)',
    buildTime: '8 Months',
    logo: sentiaLogo,
    logoAlt: 'Sentia.ai — CRM, Reimagined with AI',
    logoBg: 'transparent',
    logoWidth: { xs: 190, sm: 230 },
    logoHeight: { xs: 75, sm: 90 },
    replaceTitleWithLogo: true,
    desc: 'Enterprise AI CRM on a decoupled 3-tier microservice architecture (Vercel Edge + Dockerized HF Spaces) isolating ML inference to cut routine support OPEX by ~70%.',
    tags: ['React', 'Node.js', 'FastAPI', 'MongoDB', 'Qdrant'],
    links: { github: 'https://github.com/24archit/AI-Powered-CRM-System', live: 'https://sentia.ai.24archit.in' },
    accent: COLORS.purple,
    stats: [
      { label: 'OPEX Reduction', value: '~70%', desc: 'Automated RAG Workflows' },
      { label: 'MTTR', value: '<2s', desc: 'From 30m via Auto-Draft' },
      { label: 'Architecture', value: '3-Tier', desc: 'Vercel Edge + Docker HF' },
    ],
  },
  {
    title: 'Beatyx',
    subtitle: 'Music Streaming & Concert Discovery Platform',
    buildTime: '1 Year 7 Months',
    logo: beatyxLogo,
    logoAlt: 'Beatyx — Beat the Bits',
    logoBg: 'transparent',
    logoWidth: { xs: 185, sm: 225 },
    logoHeight: { xs: 76, sm: 92 },
    replaceTitleWithLogo: true,
    desc: 'Full-stack React/Node platform packaged for Android & iOS via Capacitor, featuring 1-hour node-cache, OWASP hardening, and rate-limited sessions.',
    tags: ['React', 'Node.js', 'Capacitor', 'MongoDB', 'Security'],
    links: { github: 'https://github.com/24archit/project.beatyx', live: 'https://beatyx.vercel.app/' },
    accent: COLORS.green,
    stats: [
      { label: 'Security', value: 'OWASP', desc: 'Helmet · XSS-Clean · HPP' },
      { label: 'Sessions', value: 'Rate-Limited', desc: 'connect-mongo Horizontal Scale' },
      { label: 'Caching', value: '1-Hour', desc: 'node-cache Reduced TTFB' },
    ],
  },
];

const CLIENT_WORK = [
  {
    title: 'Ship My Parcel',
    type: 'B2B Logistics API',
    desc: 'Real-time consignment shipping & pricing backend integrating BlueDart and Movin APIs.',
    color: COLORS.blue,
  },
  {
    title: 'Madein Cart',
    type: 'E-Commerce Platform',
    desc: 'Production store built with Supabase and Capacitor React wrappers for mobile.',
    color: COLORS.gold,
  },
  {
    title: 'JJ-Classes & Math Super Highway',
    type: 'EdTech Portal',
    desc: 'Student management system with multi-tier JWT auth and session-promotion flows.',
    color: COLORS.green,
  },
  {
    title: 'Bowling Planet & Indocrypt 2025',
    type: 'SEO & Analytics',
    desc: 'High-ranking marketing & international conference platforms with GA4 and Clarity.',
    color: COLORS.silver,
  },
];

export const Projects = () => (
  <Box id="projects" component="section" sx={{ py: { xs: 5, md: 7 }, bgcolor: '#000000', borderTop: `1px solid ${COLORS.border}` }}>
    <Container maxWidth="lg">
      <Box sx={{ mb: 8 }}>
        <Typography variant="overline" sx={{ color: COLORS.silver, mb: 1.5, display: 'block', letterSpacing: '0.1em' }}>
          Flagship Engineering
        </Typography>
        <Typography variant="h2" sx={{ fontSize: { xs: '2.25rem', md: '3.5rem' }, fontWeight: 700, color: '#fff', letterSpacing: '-0.04em' }}>
          Selected Projects.
        </Typography>
      </Box>

      <Stack spacing={4} sx={{ mb: 6 }}>
        {PROJECTS.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <Box
              sx={{
                position: 'relative',
                background: '#050505',
                borderRadius: { xs: '24px', md: '36px' },
                overflow: 'hidden',
                border: `1px solid rgba(255,255,255,0.06)`,
                transition: 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.45s ease',
                '&:hover': {
                  transform: 'scale(0.992)',
                  borderColor: alpha(p.accent, 0.35),
                },
              }}
            >
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background: `radial-gradient(circle at 80% 0%, ${alpha(p.accent, 0.12)} 0%, transparent 60%)`,
                  pointerEvents: 'none',
                }}
              />

              <Box sx={{ p: { xs: 3.5, md: 6.5 }, position: 'relative', zIndex: 1 }}>
                <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
                  <Grid size={{ xs: 12, md: 7 }}>
                    {(p.links.github || p.links.live) && (
                      <Stack direction="row" spacing={1} sx={{ mb: 3 }}>
                        {p.links.github && (
                          <IconButton
                            component="a"
                            href={p.links.github}
                            target="_blank"
                            rel="noreferrer"
                            size="small"
                            aria-label={`${p.title} GitHub`}
                            sx={{
                              color: COLORS.silver,
                              background: 'rgba(255,255,255,0.05)',
                              border: `1px solid rgba(255,255,255,0.1)`,
                              width: 36,
                              height: 36,
                              '&:hover': { color: '#fff', background: 'rgba(255,255,255,0.1)' },
                            }}
                          >
                            <GitHub sx={{ fontSize: 18 }} />
                          </IconButton>
                        )}
                        {p.links.live && (
                          <IconButton
                            component="a"
                            href={p.links.live}
                            target="_blank"
                            rel="noreferrer"
                            size="small"
                            aria-label={`${p.title} Live`}
                            sx={{
                              color: COLORS.silver,
                              background: 'rgba(255,255,255,0.05)',
                              border: `1px solid rgba(255,255,255,0.1)`,
                              width: 36,
                              height: 36,
                              '&:hover': { color: '#fff', background: 'rgba(255,255,255,0.1)' },
                            }}
                          >
                            <OpenInNew sx={{ fontSize: 18 }} />
                          </IconButton>
                        )}
                      </Stack>
                    )}

                    {p.replaceTitleWithLogo ? (
                      <Box
                        sx={{
                          mb: 2,
                          display: 'inline-flex',
                          alignItems: 'center',
                          width: p.logoWidth,
                          height: p.logoHeight,
                          maxWidth: '100%',
                          ...(p.logoBg !== 'transparent'
                            ? {
                                bgcolor: p.logoBg,
                                px: 2,
                                py: 1,
                                borderRadius: '16px',
                                border: `1px solid ${alpha(p.accent, 0.35)}`,
                              }
                            : {}),
                        }}
                      >
                        <Box
                          component="img"
                          src={p.logo}
                          alt={p.logoAlt}
                          sx={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            objectPosition: 'left center',
                            display: 'block',
                          }}
                        />
                      </Box>
                    ) : (
                      <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        alignItems={{ xs: 'flex-start', sm: 'center' }}
                        spacing={2.25}
                        sx={{ mb: 1.5 }}
                      >
                        {p.logo && (
                          <Box
                            sx={{
                              width: { xs: 68, md: 76 },
                              height: { xs: 68, md: 76 },
                              borderRadius: '20px',
                              bgcolor: '#F8F8FA',
                              p: '6px',
                              border: `1.5px solid ${alpha(p.accent, 0.4)}`,
                              boxShadow: `0 8px 24px rgba(0,0,0,0.45)`,
                              flexShrink: 0,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              overflow: 'hidden',
                            }}
                          >
                            <Box
                              component="img"
                              src={p.logo}
                              alt={p.logoAlt}
                              sx={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'contain',
                                display: 'block',
                              }}
                            />
                          </Box>
                        )}
                        <Typography
                          variant="h3"
                          sx={{
                            fontWeight: 700,
                            fontSize: { xs: '1.85rem', md: '2.65rem' },
                            letterSpacing: '-0.04em',
                            lineHeight: 1.1,
                            background: `linear-gradient(180deg, #FFFFFF 0%, ${COLORS.silverLight} 100%)`,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                          }}
                        >
                          {p.title}
                        </Typography>
                      </Stack>
                    )}

                    <Typography variant="h6" sx={{ color: p.accent, mb: 2.5, fontWeight: 500, fontSize: '1.0625rem' }}>
                      {p.subtitle}
                    </Typography>

                    <Typography variant="body1" sx={{ color: COLORS.silver, lineHeight: 1.65, mb: 4, fontSize: '1rem', maxWidth: 580 }}>
                      {p.desc}
                    </Typography>

                    <Stack direction="row" flexWrap="wrap" gap={1}>
                      {p.tags.map((tag) => (
                        <Box
                          key={tag}
                          sx={{
                            px: 1.75,
                            py: 0.625,
                            borderRadius: '980px',
                            background: 'rgba(255,255,255,0.03)',
                            border: `1px solid rgba(255,255,255,0.08)`,
                            fontSize: '0.8125rem',
                            fontWeight: 600,
                            color: COLORS.silverLight,
                          }}
                        >
                          {tag}
                        </Box>
                      ))}
                    </Stack>
                  </Grid>

                  <Grid size={{ xs: 12, md: 5 }}>
                    <Box
                      sx={{
                        background: 'rgba(255,255,255,0.02)',
                        border: '1px solid rgba(255,255,255,0.05)',
                        borderRadius: '22px',
                        p: 3.5,
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                      }}
                    >
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="baseline"
                        sx={{
                          pb: 2,
                          mb: 3,
                          borderBottom: '1px solid rgba(255,255,255,0.07)',
                        }}
                      >
                        <Typography variant="overline" sx={{ color: COLORS.silverDark, letterSpacing: '0.1em' }}>
                          Time Invested
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: '1.0625rem',
                            fontWeight: 700,
                            color: '#fff',
                            letterSpacing: '-0.015em',
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          {p.buildTime}
                        </Typography>
                      </Stack>

                      <Stack spacing={3}>
                        {p.stats.map((stat) => (
                          <Box key={stat.label}>
                            <Typography sx={{ fontSize: '1.75rem', fontWeight: 700, color: '#fff', lineHeight: 1, letterSpacing: '-0.02em', mb: 0.5 }}>
                              {stat.value}
                            </Typography>
                            <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, color: p.accent }}>
                              {stat.label}{' '}
                              <Box component="span" sx={{ color: COLORS.silverDark, fontWeight: 400 }}>
                                · {stat.desc}
                              </Box>
                            </Typography>
                          </Box>
                        ))}
                      </Stack>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </Box>
          </motion.div>
        ))}
      </Stack>

      {/* Compact Client & Freelance Shipped Work */}
      <Typography variant="overline" sx={{ color: COLORS.silverDark, mb: 2.5, display: 'block', letterSpacing: '0.1em' }}>
        Client &amp; Freelance Shipped Work
      </Typography>
      <Grid container spacing={2.5}>
        {CLIENT_WORK.map((item, idx) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item.title}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              style={{ height: '100%' }}
            >
              <Box
                sx={{
                  height: '100%',
                  background: COLORS.surface1,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: '18px',
                  p: 3,
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    borderColor: alpha(item.color, 0.35),
                    transform: 'translateY(-3px)',
                  },
                }}
              >
                <Typography sx={{ fontSize: '0.6875rem', fontWeight: 700, color: item.color, textTransform: 'uppercase', letterSpacing: '0.08em', mb: 0.75, fontFamily: '"Fira Code", monospace' }}>
                  {item.type}
                </Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#fff', fontSize: '0.9375rem', mb: 1 }}>
                  {item.title}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.silver, lineHeight: 1.55, display: 'block' }}>
                  {item.desc}
                </Typography>
              </Box>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Container>
  </Box>
);
