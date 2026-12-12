import React, { useState } from 'react';
import { Box, Container, Typography, Stack } from '@mui/material';
import { alpha } from '@mui/material/styles';
import {
  Code, School, EmojiEvents, Terminal, Groups, WorkOutline,
} from '@mui/icons-material';
import { motion, useReducedMotion } from 'framer-motion';
import { COLORS } from '../../styles/theme';

const MILESTONES = [
  {
    step: '01',
    year: '2023 – 2027',
    title: 'B.Tech CSE · IIIT-B',
    company: '8.43 CGPA (till 6th Sem)',
    desc: 'Computer Science & Engineering foundation at IIIT Bhubaneswar.',
    icon: <School sx={{ fontSize: 17 }} />,
    color: COLORS.blue,
  },
  {
    step: '02',
    year: '2024',
    title: 'SIH Top 50',
    company: 'Smart India Hackathon',
    desc: 'Led team among top 50 institutional projects at IIIT Bhubaneswar.',
    icon: <Groups sx={{ fontSize: 17 }} />,
    color: COLORS.green,
  },
  {
    step: '03',
    year: '2025',
    title: 'Global Rank 2,516',
    company: 'Amazon ML Challenge',
    desc: 'Ranked in the top ~12.5% among 20,000+ participating ML teams worldwide.',
    icon: <EmojiEvents sx={{ fontSize: 17 }} />,
    color: COLORS.purple,
  },
  {
    step: '04',
    year: 'Sept 2025',
    title: 'AIR 223',
    company: "Naukri EROH'25",
    desc: 'Placed in the Top 0.2% nationwide across ~1.3 Lakh participants.',
    icon: <EmojiEvents sx={{ fontSize: 17 }} />,
    color: COLORS.gold,
  },
  {
    step: '05',
    year: 'May 25 – Jun 26',
    title: 'Freelance SWE',
    company: 'Canopux (Freelance Company)',
    desc: 'Shipped B2B logistics, e-commerce, EdTech, and SEO platforms.',
    icon: <WorkOutline sx={{ fontSize: 17 }} />,
    color: COLORS.purple,
  },
  {
    step: '06',
    year: 'Feb 2026 – Now',
    title: 'Placement Coordinator',
    company: 'IIIT Bhubaneswar · Active',
    desc: 'Coordinating recruitment drives and placement logistics for the batch.',
    icon: <Groups sx={{ fontSize: 17 }} />,
    color: COLORS.blue,
    active: true,
  },
  {
    step: '07',
    year: 'Mar – Jul 2026',
    title: 'Technical Contributor',
    company: 'OCAC & IIIT Bhubaneswar',
    desc: 'Architected an AI-based cattle biometric system across a 300+ unit State Data Center pilot.',
    icon: <Code sx={{ fontSize: 17 }} />,
    color: COLORS.accent,
  },
  {
    step: '08',
    year: 'Sept 2026',
    title: 'National Semi-Finalist',
    company: 'Flipkart GRiD 8.0',
    desc: 'Represented IIIT-B in Flipkart\'s premier national engineering challenge.',
    icon: <Terminal sx={{ fontSize: 17 }} />,
    color: COLORS.blue,
  },
  {
    step: '09',
    year: 'Dec 2026',
    title: 'AIR 10 · Campus Scholar',
    company: "Naukri EROH'26 · Top 0.01%",
    desc: '16 Naukri Campus Scholars nationwide + 1-semester academic scholarship.',
    icon: <EmojiEvents sx={{ fontSize: 17 }} />,
    color: COLORS.gold,
    summit: true,
  },
];

const ROWS = [
  { items: MILESTONES.slice(0, 3), reverseDesktop: false, turnSide: 'right' },
  { items: MILESTONES.slice(3, 6), reverseDesktop: true, turnSide: 'left' },
  { items: MILESTONES.slice(6, 9), reverseDesktop: false, turnSide: null },
];

const MilestoneCard = ({ item, hoveredStep, setHoveredStep, reduceMotion, index }) => {
  const isHovered = hoveredStep === item.step;
  const isHighlighted = isHovered || item.summit;

  return (
    <motion.div
      initial={reduceMotion ? {} : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.4), ease: [0.16, 1, 0.3, 1] }}
      style={{ height: '100%' }}
    >
      <Box
        onMouseEnter={() => setHoveredStep(item.step)}
        onMouseLeave={() => setHoveredStep(null)}
        sx={{
          height: '100%',
          position: 'relative',
          background: item.summit
            ? `linear-gradient(155deg, ${alpha(COLORS.gold, 0.12)} 0%, #09090B 55%)`
            : isHovered
              ? '#111115'
              : '#070709',
          border: `1px solid ${
            item.summit
              ? alpha(COLORS.gold, 0.45)
              : isHovered
                ? alpha(item.color, 0.45)
                : COLORS.border
          }`,
          borderRadius: '20px',
          p: 2.75,
          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
          boxShadow: item.summit
            ? `0 12px 40px ${alpha(COLORS.gold, 0.16)}`
            : isHovered
              ? `0 14px 36px ${alpha(item.color, 0.18)}`
              : 'none',
          overflow: 'hidden',
        }}
      >
        {/* Subtle corner glow */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at top right, ${alpha(item.color, isHighlighted ? 0.15 : 0.06)} 0%, transparent 65%)`,
            pointerEvents: 'none',
          }}
        />

        <Box sx={{ position: 'relative', zIndex: 1 }}>
          {/* Top Node Row (aligns with snake rail at ~32px from top) */}
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
            <Stack direction="row" alignItems="center" spacing={1.25}>
              <Box sx={{ position: 'relative', width: 38, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {(item.summit || item.active) && !reduceMotion && (
                  <motion.div
                    animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '50%',
                      border: `1.5px solid ${item.color}`,
                      pointerEvents: 'none',
                    }}
                  />
                )}
                <Box
                  sx={{
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    background: item.summit || isHovered ? item.color : alpha(item.color, 0.14),
                    border: `1.5px solid ${item.summit || isHovered ? item.color : alpha(item.color, 0.4)}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: item.summit || isHovered ? '#000' : item.color,
                    transition: 'all 0.25s ease',
                    boxShadow: item.summit ? `0 0 18px ${alpha(COLORS.gold, 0.55)}` : 'none',
                  }}
                >
                  {item.icon}
                </Box>
              </Box>

              <Typography
                sx={{
                  color: item.color,
                  fontWeight: 700,
                  fontSize: '0.6875rem',
                  fontFamily: '"Fira Code", monospace',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                }}
              >
                {item.year}
              </Typography>
            </Stack>

            <Typography
              sx={{
                fontFamily: '"Fira Code", monospace',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: item.summit ? COLORS.gold : COLORS.silverDark,
                px: 1,
                py: 0.25,
                borderRadius: '8px',
                bgcolor: item.summit ? alpha(COLORS.gold, 0.12) : 'rgba(255,255,255,0.03)',
                border: `1px solid ${item.summit ? alpha(COLORS.gold, 0.3) : 'rgba(255,255,255,0.06)'}`,
              }}
            >
              {item.step}
            </Typography>
          </Stack>

          <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff', fontSize: '1.05rem', mb: 0.25, lineHeight: 1.3 }}>
            {item.title}
          </Typography>
          <Typography sx={{ color: item.color, fontWeight: 600, fontSize: '0.8125rem', mb: 1.25 }}>
            {item.company}
          </Typography>
          <Typography variant="body2" sx={{ color: COLORS.silver, fontSize: '0.8125rem', lineHeight: 1.55 }}>
            {item.desc}
          </Typography>
        </Box>
      </Box>
    </motion.div>
  );
};

export const Journey = () => {
  const [hoveredStep, setHoveredStep] = useState(null);
  const reduceMotion = useReducedMotion();

  return (
    <Box
      id="journey"
      component="section"
      sx={{
        py: { xs: 6, md: 8 },
        bgcolor: COLORS.black,
        borderTop: `1px solid ${COLORS.border}`,
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'flex-end' }}
          sx={{ mb: { xs: 5, md: 7 } }}
          spacing={2}
        >
          <Box>
            <Typography variant="overline" sx={{ color: COLORS.silver, mb: 1.5, display: 'block', letterSpacing: '0.1em' }}>
              2023 → 2026 Progression
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, color: '#fff' }}>
              Career Milestones
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: COLORS.silverDark, maxWidth: 320 }}>
            From CSE foundations at IIIT-B to AIR 10 nationwide.
          </Typography>
        </Stack>

        {/* Desktop Serpentine Snake Ladder (md+) */}
        <Box sx={{ display: { xs: 'none', md: 'block' }, px: 4 }}>
          {ROWS.map((row, rowIdx) => {
            const isFirstRow = rowIdx === 0;
            const isLastRow = rowIdx === ROWS.length - 1;
            const flowRightToLeft = row.reverseDesktop;

            return (
              <Box
                key={rowIdx}
                sx={{
                  position: 'relative',
                  mb: isLastRow ? 0 : 5,
                }}
              >
                {/* Horizontal Snake Track behind this row's node line */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 41,
                    left: isFirstRow ? '16%' : '-24px',
                    right: isLastRow ? '16%' : '-24px',
                    height: '2px',
                    bgcolor: 'rgba(255,255,255,0.08)',
                    overflow: 'hidden',
                    zIndex: 0,
                  }}
                >
                  {!reduceMotion && (
                    <motion.div
                      animate={{
                        x: flowRightToLeft ? ['120%', '-40%'] : ['-40%', '120%'],
                      }}
                      transition={{
                        duration: 3.2,
                        delay: rowIdx * 1.0,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                      style={{
                        width: '32%',
                        height: '100%',
                        background: `linear-gradient(90deg, transparent, ${COLORS.accent}, ${COLORS.gold}, transparent)`,
                        boxShadow: `0 0 12px ${COLORS.accent}`,
                      }}
                    />
                  )}
                </Box>

                {/* Serpentine U-Turn Curve to Next Row */}
                {row.turnSide === 'right' && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 41,
                      right: '-24px',
                      width: '28px',
                      height: 'calc(100% + 40px)',
                      borderTop: `2px solid rgba(255,255,255,0.1)`,
                      borderRight: `2px solid ${alpha(COLORS.accent, 0.35)}`,
                      borderBottom: `2px solid rgba(255,255,255,0.1)`,
                      borderTopRightRadius: '26px',
                      borderBottomRightRadius: '26px',
                      pointerEvents: 'none',
                      zIndex: 0,
                    }}
                  />
                )}
                {row.turnSide === 'left' && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 41,
                      left: '-24px',
                      width: '28px',
                      height: 'calc(100% + 40px)',
                      borderTop: `2px solid rgba(255,255,255,0.1)`,
                      borderLeft: `2px solid ${alpha(COLORS.gold, 0.38)}`,
                      borderBottom: `2px solid rgba(255,255,255,0.1)`,
                      borderTopLeftRadius: '26px',
                      borderBottomLeftRadius: '26px',
                      pointerEvents: 'none',
                      zIndex: 0,
                    }}
                  />
                )}

                {/* 3-Column Row Grid */}
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: 3,
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  {row.items.map((item, colIdx) => (
                    <Box
                      key={item.step}
                      sx={{
                        order: flowRightToLeft ? 2 - colIdx : colIdx,
                        height: '100%',
                      }}
                    >
                      <MilestoneCard
                        item={item}
                        hoveredStep={hoveredStep}
                        setHoveredStep={setHoveredStep}
                        reduceMotion={reduceMotion}
                        index={rowIdx * 3 + colIdx}
                      />
                    </Box>
                  ))}
                </Box>
              </Box>
            );
          })}
        </Box>

        {/* Mobile / Tablet Vertical Ladder (xs - sm) */}
        <Box sx={{ display: { xs: 'block', md: 'none' }, position: 'relative', pl: 3 }}>
          <Box
            sx={{
              position: 'absolute',
              left: 11,
              top: 20,
              bottom: 20,
              width: '2px',
              background: `linear-gradient(to bottom, ${COLORS.blue}, ${COLORS.accent}, ${COLORS.gold})`,
              opacity: 0.45,
            }}
          />
          <Stack spacing={2.5}>
            {MILESTONES.map((item, idx) => (
              <Box key={item.step} sx={{ position: 'relative' }}>
                <Box
                  sx={{
                    position: 'absolute',
                    left: -18,
                    top: 34,
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    bgcolor: item.color,
                    boxShadow: `0 0 10px ${item.color}`,
                  }}
                />
                <MilestoneCard
                  item={item}
                  hoveredStep={hoveredStep}
                  setHoveredStep={setHoveredStep}
                  reduceMotion={reduceMotion}
                  index={idx}
                />
              </Box>
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};
