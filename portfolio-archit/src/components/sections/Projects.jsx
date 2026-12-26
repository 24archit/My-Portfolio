import React from 'react';
import { Box, Container, Typography, Grid, Stack, IconButton } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { GitHub, OpenInNew, AccountBalance } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { COLORS } from '../../styles/theme';
import { Tilt } from '../ui/Tilt';
import { Stage } from '../three/Stage';
import cattleLogo from '../../assets/project-cattle-biometric.png';
import sentiaLogo from '../../assets/project-sentia-ai.png';
import beatyxLogo from '../../assets/project-beatyx.png';

const PROJECTS = [
  {
    title: 'AI-Based Cattle Biometric System',
    subtitle: 'Computer Vision & Identity Pipeline',
    sponsor: 'Government of Odisha, India Sponsored',
    buildTime: '10 Months',
    scene: 'cattle',
    logo: cattleLogo,
    logoAlt: 'AI-Based Cattle Biometric System logo',
    replaceTitleWithLogo: false,
    desc: 'Split GPU inference and CPU web workloads across VMs to cut idle compute costs for a 1000+ unit State Data Center pilot.',
    tags: ['Python', 'PyTorch', 'OpenCV', 'Qdrant', 'REST'],
    links: { github: null, live: null },
    accent: COLORS.accent,
    stats: [
      { value: '88→97%', label: 'Accuracy' },
      { value: '1000+', label: 'Pilot Units' },
      { value: 'GPU/CPU', label: 'Split VMs' },
    ],
  },
  {
    title: 'Sentia.ai',
    subtitle: 'AI CRM for E-Commerce',
    buildTime: '8 Months',
    scene: 'tiers',
    logo: sentiaLogo,
    logoAlt: 'Sentia.ai — CRM, Reimagined with AI',
    logoWidth: 148,
    logoHeight: 54,
    replaceTitleWithLogo: true,
    desc: 'Decoupled 3-tier microservice AI CRM (Vercel Edge + Dockerized HF Spaces) with Agentic Auto-Draft on Qdrant RAG.',
    tags: ['React', 'Node.js', 'FastAPI', 'MongoDB', 'Qdrant'],
    links: { github: 'https://github.com/24archit/AI-Powered-CRM-System', live: 'https://sentia.ai.24archit.in' },
    accent: COLORS.purple,
    stats: [
      { value: '~70%', label: 'OPEX Cut' },
      { value: '<2s', label: 'MTTR' },
      { value: '3-Tier', label: 'Edge + HF' },
    ],
  },
  {
    title: 'Beatyx',
    subtitle: 'Music & Concert Platform',
    buildTime: '1 Yr 7 Mos',
    scene: 'equalizer',
    logo: beatyxLogo,
    logoAlt: 'Beatyx — Beat the Bits',
    logoWidth: 142,
    logoHeight: 54,
    replaceTitleWithLogo: true,
    desc: 'Full-stack React/Node app packaged for Android & iOS via Capacitor with 1-hour node-cache, OWASP hardening, and rate-limited sessions.',
    tags: ['React', 'Node.js', 'Capacitor', 'MongoDB', 'OWASP'],
    links: { github: 'https://github.com/24archit/project.beatyx', live: 'https://beatyx.vercel.app/' },
    accent: COLORS.green,
    stats: [
      { value: 'OWASP', label: 'Hardened' },
      { value: '1-Hour', label: 'Cache' },
      { value: 'Scaled', label: 'Sessions' },
    ],
  },
];

const CLIENT_WORK = [
  {
    title: 'Ship My Parcel',
    type: 'B2B Logistics API',
    desc: 'Real-time shipping & pricing backend via BlueDart and Movin APIs.',
    color: COLORS.blue,
  },
  {
    title: 'Madein Cart',
    type: 'E-Commerce',
    desc: 'Cross-platform store built with Supabase and Capacitor React wrappers.',
    color: COLORS.gold,
  },
  {
    title: 'JJ-Classes & Math Super Highway',
    type: 'EdTech Portal',
    desc: 'Multi-tier JWT auth and session-promotion student management flows.',
    color: COLORS.green,
  },
  {
    title: 'Bowling Planet & Indocrypt 2025',
    type: 'SEO & Analytics',
    desc: 'Marketing & conference platforms instrumented with GA4 and Clarity.',
    color: COLORS.silver,
  },
];

export const Projects = () => (
  <Box id="projects" component="section" sx={{ py: { xs: 5, md: 7 }, bgcolor: '#000000', borderTop: `1px solid ${COLORS.border}` }}>
    <Container maxWidth="lg">
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'flex-end' }}
        sx={{ mb: 5 }}
        spacing={1.5}
      >
        <Box>
          <Typography variant="overline" sx={{ color: COLORS.silver, mb: 1, display: 'block', letterSpacing: '0.1em' }}>
            Flagship Engineering
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, fontWeight: 700, color: '#fff' }}>
            Selected Projects
          </Typography>
        </Box>
      </Stack>

      {/* Compact 3-Column Flagship Projects Grid */}
      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        {PROJECTS.map((p, i) => (
          <Grid size={{ xs: 12, md: 4 }} key={p.title}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{ height: '100%' }}
            ><Tilt>
              <Box
                sx={{
                  height: '100%',
                  position: 'relative',
                  background: '#050505',
                  borderRadius: '22px',
                  overflow: 'hidden',
                  border: `1px solid rgba(255,255,255,0.06)`,
                  p: 3,
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.35s ease, border-color 0.35s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: alpha(p.accent, 0.38),
                  },
                }}
              >
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background: `radial-gradient(circle at top right, ${alpha(p.accent, 0.12)} 0%, transparent 65%)`,
                    pointerEvents: 'none',
                  }}
                />

                {/* Top-Right Background Numbering */}
                <Typography
                  aria-hidden="true"
                  sx={{
                    position: 'absolute',
                    top: 6,
                    right: 16,
                    fontFamily: '"Fira Code", monospace',
                    fontSize: { xs: '3.75rem', md: '4.5rem' },
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: '-0.05em',
                    color: alpha(p.accent, 0.1),
                    pointerEvents: 'none',
                    userSelect: 'none',
                    zIndex: 0,
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </Typography>

                <Box sx={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <Stage scene={p.scene} style={{ height: 210, margin: '-8px -8px 16px' }} />

                  {/* Header Row: Logo/Title (top-right clear for watermark) */}
                  <Box sx={{ mb: 2, minHeight: 56, pr: 6, display: 'flex', alignItems: 'center' }}>
                    {p.replaceTitleWithLogo ? (
                      <Box sx={{ width: p.logoWidth, height: p.logoHeight, maxWidth: '100%', display: 'flex', alignItems: 'center' }}>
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
                      <Stack direction="row" alignItems="center" spacing={1.5}>
                        <Box
                          sx={{
                            width: 48,
                            height: 48,
                            borderRadius: '13px',
                            bgcolor: '#F8F8FA',
                            p: '4px',
                            border: `1.5px solid ${alpha(p.accent, 0.4)}`,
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
                            sx={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                          />
                        </Box>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff', fontSize: '1.05rem', lineHeight: 1.2 }}>
                          {p.title}
                        </Typography>
                      </Stack>
                    )}
                  </Box>

                  {/* Subtitle + Build Duration */}
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="baseline"
                    spacing={1}
                    sx={{ mb: 1.5, pb: 1.5, borderBottom: '1px solid rgba(255,255,255,0.06)' }}
                  >
                    <Typography sx={{ color: p.accent, fontWeight: 600, fontSize: '0.8125rem' }}>
                      {p.subtitle}
                    </Typography>
                    <Typography
                      sx={{
                        color: COLORS.silverLight,
                        fontWeight: 700,
                        fontSize: '0.75rem',
                        fontFamily: '"Fira Code", monospace',
                        whiteSpace: 'nowrap',
                        flexShrink: 0,
                      }}
                    >
                      {p.buildTime}
                    </Typography>
                  </Stack>

                  {/* Optional Institutional Sponsor Tag */}
                  {p.sponsor && (
                    <Box
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 0.75,
                        alignSelf: 'flex-start',
                        px: 1.5,
                        py: 0.45,
                        mb: 1.75,
                        borderRadius: '980px',
                        bgcolor: alpha(COLORS.gold, 0.08),
                        border: `1px solid ${alpha(COLORS.gold, 0.28)}`,
                      }}
                    >
                      <AccountBalance sx={{ fontSize: 13, color: COLORS.gold }} />
                      <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: COLORS.gold, letterSpacing: '0.01em' }}>
                        {p.sponsor}
                      </Typography>
                    </Box>
                  )}

                  {/* Description */}
                  <Typography variant="body2" sx={{ color: COLORS.silver, lineHeight: 1.6, mb: 2.5, flexGrow: 1, fontSize: '0.875rem' }}>
                    {p.desc}
                  </Typography>

                  {/* Compact 3-Column Metrics Strip */}
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: 1,
                      py: 1.75,
                      px: 1.5,
                      mb: 2.25,
                      borderRadius: '14px',
                      bgcolor: 'rgba(255,255,255,0.025)',
                      border: '1px solid rgba(255,255,255,0.05)',
                    }}
                  >
                    {p.stats.map((stat) => (
                      <Box key={stat.label} sx={{ textAlign: 'center' }}>
                        <Typography sx={{ fontSize: '0.9375rem', fontWeight: 700, color: '#fff', lineHeight: 1.2 }}>
                          {stat.value}
                        </Typography>
                        <Typography sx={{ fontSize: '0.6875rem', color: COLORS.silverDark, mt: 0.25 }}>
                          {stat.label}
                        </Typography>
                      </Box>
                    ))}
                  </Box>

                  {/* Footer Row: Compact Tags + Action Links */}
                  <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={1}>
                    <Stack direction="row" flexWrap="wrap" gap={0.75}>
                      {p.tags.map((tag) => (
                        <Box
                          key={tag}
                          sx={{
                            px: 1.25,
                            py: 0.35,
                            borderRadius: '980px',
                            background: 'rgba(255,255,255,0.03)',
                            border: `1px solid rgba(255,255,255,0.08)`,
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            color: COLORS.silverLight,
                          }}
                        >
                          {tag}
                        </Box>
                      ))}
                    </Stack>

                    {(p.links.github || p.links.live) && (
                      <Stack direction="row" spacing={0.75} sx={{ flexShrink: 0, ml: 'auto' }}>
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
                              width: 30,
                              height: 30,
                              '&:hover': { color: '#fff', background: 'rgba(255,255,255,0.12)' },
                            }}
                          >
                            <GitHub sx={{ fontSize: 15 }} />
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
                              width: 30,
                              height: 30,
                              '&:hover': { color: '#fff', background: 'rgba(255,255,255,0.12)' },
                            }}
                          >
                            <OpenInNew sx={{ fontSize: 15 }} />
                          </IconButton>
                        )}
                      </Stack>
                    )}
                  </Stack>
                </Box>
              </Box>
            </Tilt></motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Compact Client & Freelance Shipped Work */}
      <Typography variant="overline" sx={{ color: COLORS.silverDark, mb: 2, display: 'block', letterSpacing: '0.1em' }}>
        Client &amp; Freelance Shipped Work
      </Typography>
      <Grid container spacing={2}>
        {CLIENT_WORK.map((item, idx) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item.title}>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              style={{ height: '100%' }}
            ><Tilt>
              <Box
                sx={{
                  height: '100%',
                  position: 'relative',
                  overflow: 'hidden',
                  background: COLORS.surface1,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: '16px',
                  p: 2.25,
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    borderColor: alpha(item.color, 0.35),
                    transform: 'translateY(-3px)',
                  },
                }}
              >
                <Typography
                  aria-hidden="true"
                  sx={{
                    position: 'absolute',
                    top: 6,
                    right: 12,
                    fontFamily: '"Fira Code", monospace',
                    fontSize: '2.25rem',
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: '-0.05em',
                    color: alpha(item.color, 0.1),
                    pointerEvents: 'none',
                    userSelect: 'none',
                  }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </Typography>
                <Typography sx={{ fontSize: '0.65rem', fontWeight: 700, color: item.color, textTransform: 'uppercase', letterSpacing: '0.08em', mb: 0.5, fontFamily: '"Fira Code", monospace', position: 'relative' }}>
                  {item.type}
                </Typography>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#fff', fontSize: '0.9rem', mb: 0.5, position: 'relative' }}>
                  {item.title}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.silver, lineHeight: 1.5, display: 'block', position: 'relative' }}>
                  {item.desc}
                </Typography>
              </Box>
            </Tilt></motion.div>
          </Grid>
        ))}
      </Grid>
    </Container>
  </Box>
);
