import React, { useRef, useState } from 'react';
import { Box, Container, Typography, Stack, IconButton } from '@mui/material';
import { alpha } from '@mui/material/styles';
import {
  Code, School, EmojiEvents, Terminal, Groups, WorkOutline, ArrowBack, ArrowForward,
} from '@mui/icons-material';
import { motion, useInView, useReducedMotion, useSpring } from 'framer-motion';
import { COLORS, METALLIC } from '../../styles/theme';

const MILESTONES = [
  {
    step: '01',
    year: '2023 – 2027',
    title: 'B.Tech CSE · IIIT Bhubaneswar',
    company: '8.43 CGPA (till 6th Sem)',
    desc: 'Computer Science & Engineering foundation at IIIT Bhubaneswar.',
    icon: <School sx={{ fontSize: 22 }} />,
    color: COLORS.blue,
  },
  {
    step: '02',
    year: '2024',
    title: 'SIH Top 50',
    company: 'Smart India Hackathon',
    desc: 'Led team among top 50 institutional projects at IIIT Bhubaneswar.',
    icon: <Groups sx={{ fontSize: 22 }} />,
    color: COLORS.green,
  },
  {
    step: '03',
    year: '2025',
    title: 'Amazon ML Challenge 2025',
    company: 'Global Rank 2,516',
    desc: 'Ranked in the top ~12.5% among 20,000+ participating ML teams worldwide.',
    icon: <EmojiEvents sx={{ fontSize: 22 }} />,
    color: COLORS.purple,
  },
  {
    step: '04',
    year: 'Sept 2025',
    title: 'Naukri EROH 2025 · AIR 223',
    company: "Engineers' Ring of Honour",
    desc: 'Placed in the Top 0.2% nationwide across ~1.3 Lakh participants.',
    icon: <EmojiEvents sx={{ fontSize: 22 }} />,
    color: COLORS.gold,
  },
  {
    step: '05',
    year: 'May 25 – Jun 26',
    title: 'Freelance SWE',
    company: 'Canopux (Freelance Company)',
    desc: 'Shipped B2B logistics, e-commerce, EdTech, and SEO platforms.',
    icon: <WorkOutline sx={{ fontSize: 22 }} />,
    color: COLORS.purple,
  },
  {
    step: '06',
    year: 'Feb 2026 – Now',
    title: 'Placement Coordinator',
    company: 'IIIT Bhubaneswar · Active',
    desc: 'Coordinating recruitment drives and placement logistics for the batch.',
    icon: <Groups sx={{ fontSize: 22 }} />,
    color: COLORS.blue,
    active: true,
  },
  {
    step: '07',
    year: 'Mar – Jul 2026',
    title: 'Internship (AI/ML)',
    company: 'IIIT Bhubaneswar & OCAC',
    desc: 'Architected an AI-based cattle biometric system across a 1000+ unit State Data Center pilot.',
    icon: <Code sx={{ fontSize: 22 }} />,
    color: COLORS.accent,
  },
  {
    step: '08',
    year: 'Sept 2026',
    title: 'Flipkart GRiD 8.0 · National Semi-Finalist',
    company: 'Flipkart Early Careers',
    desc: 'Represented IIIT Bhubaneswar in Flipkart\'s premier national engineering challenge.',
    icon: <Terminal sx={{ fontSize: 22 }} />,
    color: COLORS.blue,
  },
  {
    step: '09',
    year: 'Dec 2026',
    title: 'Naukri EROH 2026 · AIR 10',
    company: "Engineers' Ring of Honour · Campus Scholar · Top 0.01%",
    desc: '16 Naukri Campus Scholars nationwide + 1-semester academic scholarship.',
    icon: <EmojiEvents sx={{ fontSize: 22 }} />,
    color: COLORS.gold,
    summit: true,
  },
];

// Newest first: the stack opens on the latest result and travels back in time.
const TIMELINE = [...MILESTONES].reverse();
const LAST = TIMELINE.length - 1;
const VISIBLE_DEPTH = 5;
const GLIDE = { type: 'spring', stiffness: 130, damping: 22, mass: 0.9 };

const place = (depth, spread) => {
  // Cards already passed fly out toward the viewer.
  if (depth < 0) return { y: 90, z: 260, opacity: 0 };
  const step = spread ? depth : 0;
  return { y: -46 * step, z: -120 * step, opacity: depth > VISIBLE_DEPTH ? 0 : 1 };
};

const TimeCard = ({ item, depth, spread, reduce, onSelect }) => {
  const front = depth === 0;

  return (
    <motion.div
      id={front ? 'milestone-card' : undefined}
      role={front ? 'tabpanel' : undefined}
      aria-labelledby={front ? `milestone-${item.step}` : undefined}
      aria-hidden={!front}
      initial={false}
      animate={place(depth, spread)}
      transition={reduce ? { duration: 0 } : GLIDE}
      onClick={front ? undefined : onSelect}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: TIMELINE.length - depth,
        cursor: front ? 'default' : 'pointer',
        pointerEvents: depth < 0 || depth > VISIBLE_DEPTH ? 'none' : 'auto',
      }}
    >
      <Box
        sx={{
          height: '100%',
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '26px',
          border: `1px solid ${alpha(item.color, front ? 0.45 : 0.28)}`,
          background: `radial-gradient(ellipse 90% 80% at 100% 0%, ${alpha(item.color, 0.2)}, transparent 65%), linear-gradient(180deg, #131318, #08080a 55%)`,
          boxShadow: front ? `0 30px 80px rgba(0,0,0,0.75), 0 0 60px ${alpha(item.color, 0.14)}` : '0 -8px 30px rgba(0,0,0,0.5)',
          transition: 'border-color 0.3s ease, box-shadow 0.4s ease',
          display: 'flex',
          flexDirection: 'column',
          p: { xs: 2.5, md: 4 },
          pt: { xs: 1.25, md: 1.25 },
        }}
      >
        {/* This strip is what stays visible while the card waits in the stack */}
        <Stack direction="row" alignItems="center" justifyContent="space-between" gap={2} sx={{ height: 28, flexShrink: 0 }}>
          <Typography noWrap sx={{ color: item.color, fontWeight: 700, fontSize: '0.875rem', flexShrink: 0 }}>
            {item.year}
          </Typography>
          <Typography noWrap sx={{ color: COLORS.silver, fontWeight: 500, fontSize: '0.875rem', opacity: front ? 0 : 1, transition: 'opacity 0.25s ease' }}>
            {item.title}
          </Typography>
        </Stack>

        <Box sx={{ mt: 'auto' }}>
          <Box
            sx={{
              width: 52, height: 52, mb: { xs: 2, md: 3 }, borderRadius: '16px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: item.color,
              background: alpha(item.color, 0.13),
              border: `1px solid ${alpha(item.color, 0.35)}`,
            }}
          >
            {item.icon}
          </Box>
          <Typography
            component="h3"
            sx={{
              fontSize: { xs: '1.75rem', md: item.title.length > 24 ? '2.25rem' : '3rem' },
              fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.08, pb: 0.5, mb: 1,
              background: METALLIC, WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent',
              textWrap: 'balance',
            }}
          >
            {item.title}
          </Typography>
          <Typography sx={{ color: item.color, fontWeight: 600, fontSize: { xs: '0.9375rem', md: '1.0625rem' }, mb: 1.25 }}>
            {item.company}
          </Typography>
          <Typography sx={{ color: COLORS.silverLight, fontSize: { xs: '0.9375rem', md: '1.0625rem' }, lineHeight: 1.6, maxWidth: '46ch' }}>
            {item.desc}
          </Typography>
        </Box>

        {/* Depth haze */}
        <Box
          aria-hidden="true"
          sx={{ position: 'absolute', inset: 0, bgcolor: '#000', pointerEvents: 'none', transition: 'opacity 0.4s ease' }}
          style={{ opacity: Math.min(0.72, Math.max(0, depth) * 0.14) }}
        />
      </Box>
    </motion.div>
  );
};

export const Journey = () => {
  const [index, setIndex] = useState(0);
  const stage = useRef(null);
  const tabs = useRef([]);
  const reduce = useReducedMotion();
  const spread = useInView(stage, { once: true, amount: 0.35 }) || reduce;
  const rotateX = useSpring(0, { stiffness: 90, damping: 18 });
  const rotateY = useSpring(0, { stiffness: 90, damping: 18 });

  const go = (next) => setIndex(Math.min(LAST, Math.max(0, next)));

  const onLean = (event) => {
    if (reduce || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    rotateY.set(((event.clientX - box.left) / box.width - 0.5) * 9);
    rotateX.set(((event.clientY - box.top) / box.height - 0.5) * -6);
  };
  const onRest = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const onKeyDown = (event) => {
    const next = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: LAST }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const target = Math.min(LAST, Math.max(0, next));
    setIndex(target);
    tabs.current[target]?.focus();
  };

  const arrow = {
    width: 46, height: 46, color: '#fff',
    background: 'rgba(255,255,255,0.05)', border: `1px solid ${COLORS.border}`,
    '&:hover': { background: 'rgba(255,255,255,0.12)' },
    '&.Mui-disabled': { color: COLORS.silverDark },
  };

  return (
    <Box
      id="journey"
      component="section"
      sx={{ py: { xs: 6, md: 10 }, bgcolor: COLORS.black, borderTop: `1px solid ${COLORS.border}`, overflow: 'hidden' }}
    >
      <Container maxWidth="lg">
        <Box sx={{ mb: { xs: 3, md: 4 } }}>
          <Typography variant="overline" sx={{ color: COLORS.silver, mb: 1.5, display: 'block', letterSpacing: '0.1em' }}>
            2023 → 2026 Progression
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, color: '#fff' }}>
            Career Milestones
          </Typography>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'minmax(0,5fr) minmax(0,7fr)' }, gap: { xs: 4, md: 8 }, alignItems: 'end', mt: { md: '-124px' } }}>
          {/* Rail: every milestone at a glance */}
          <Box role="tablist" aria-label="Career milestones" aria-orientation="vertical" onKeyDown={onKeyDown} sx={{ order: { xs: 2, md: 1 } }}>
            {TIMELINE.map((item, i) => {
              const selected = i === index;
              return (
                <Box
                  key={item.step}
                  component="button"
                  type="button"
                  role="tab"
                  id={`milestone-${item.step}`}
                  aria-selected={selected}
                  aria-controls="milestone-card"
                  tabIndex={selected ? 0 : -1}
                  ref={(node) => { tabs.current[i] = node; }}
                  onClick={() => setIndex(i)}
                  sx={{
                    position: 'relative', width: '100%', display: 'grid',
                    gridTemplateColumns: { xs: '104px minmax(0,1fr)', sm: '136px minmax(0,1fr)' },
                    gap: 1.5, alignItems: 'center', minHeight: 54, px: 2, py: 1,
                    border: 0, borderRadius: '14px', background: 'none', cursor: 'pointer',
                    font: 'inherit', textAlign: 'left',
                    color: selected ? '#fff' : COLORS.silver,
                    transition: 'color 0.2s ease',
                    '&:hover': { color: '#fff' },
                    '&:focus-visible': { outline: `2px solid ${item.color}`, outlineOffset: '-2px' },
                  }}
                >
                  {selected && (
                    <motion.span
                      layoutId="milestone-highlight"
                      transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 32 }}
                      style={{
                        position: 'absolute', inset: 0, borderRadius: 14,
                        background: alpha(item.color, 0.13), border: `1px solid ${alpha(item.color, 0.4)}`,
                      }}
                    />
                  )}
                  <Box component="span" sx={{ position: 'relative', fontSize: '0.8125rem', fontWeight: 600, color: selected ? item.color : 'inherit' }}>
                    {item.year}
                  </Box>
                  <Box component="span" sx={{ position: 'relative', fontSize: '0.9375rem', fontWeight: 600, lineHeight: 1.3 }}>
                    {item.title}
                  </Box>
                </Box>
              );
            })}
          </Box>

          {/* Time stack */}
          <Box sx={{ order: { xs: 1, md: 2 } }}>
            <Box
              ref={stage}
              onPointerMove={onLean}
              onPointerLeave={onRest}
              sx={{ pt: { xs: '180px', md: '170px' }, perspective: '1200px', perspectiveOrigin: '50% 20%' }}
            >
              <motion.div
                onPanEnd={(_, { offset }) => {
                  if (Math.abs(offset.x) > 50 && Math.abs(offset.x) > Math.abs(offset.y)) go(index + (offset.x < 0 ? 1 : -1));
                }}
                style={{ position: 'relative', transformStyle: 'preserve-3d', rotateX, rotateY, touchAction: 'pan-y' }}
              >
                <Box sx={{ height: { xs: 330, md: 390 } }} />
                {TIMELINE.map((item, i) => (
                  <TimeCard
                    key={item.step}
                    item={item}
                    depth={i - index}
                    spread={spread}
                    reduce={reduce}
                    onSelect={() => setIndex(i)}
                  />
                ))}
              </motion.div>
            </Box>

            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 3 }}>
              <Typography sx={{ color: COLORS.silver, fontSize: '0.875rem' }}>
                {index === 0 ? 'Latest milestone' : `${index} step${index > 1 ? 's' : ''} back in time`}
              </Typography>
              <Stack direction="row" spacing={1}>
                <IconButton aria-label="Later milestone" disabled={index === 0} onClick={() => go(index - 1)} sx={arrow}><ArrowBack /></IconButton>
                <IconButton aria-label="Earlier milestone" disabled={index === LAST} onClick={() => go(index + 1)} sx={arrow}><ArrowForward /></IconButton>
              </Stack>
            </Stack>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};
