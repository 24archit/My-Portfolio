import React, { useState } from 'react';
import { Box, Container, Typography, Stack } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { COLORS } from '../../styles/theme';
import { Stage } from '../three/Stage';

const SKILLS = [
  { category: 'Core Engineering',    color: COLORS.accent,  skills: ['DSA', 'OOP', 'OS', 'DBMS', 'System Design', 'API Design', 'SQL', 'Caching', 'Rate Limiting'] },
  { category: 'Full-Stack',          color: COLORS.green,   skills: ['TypeScript / JS', 'Python', 'Node.js / Express', 'React / Capacitor', 'REST', 'JWT', 'Supabase', 'MongoDB'] },
  { category: 'AI / ML & Data',      color: COLORS.red,     skills: ['Machine Learning', 'Deep Learning', 'PyTorch', 'OpenCV', 'Qdrant / HNSW'] },
  { category: 'Cloud & Deployment',  color: COLORS.blue,    skills: ['Docker', 'Vercel', 'Render', 'Hugging Face Spaces', 'GitHub'] },
  { category: 'Developer Tools',     color: COLORS.gold,    skills: ['Git', 'VS Code', 'Postman', 'Linux CLI'] },
  { category: 'AI Dev Tools',        color: COLORS.purple,  skills: ['Claude Code', 'Cursor', 'Codex', 'GitHub Copilot'] },
];

export const Skills = () => {
  const [active, setActive] = useState(null);

  return (
    <Box id="skills" component="section" sx={{ py: { xs: 6, md: 10 }, bgcolor: COLORS.black, overflow: 'hidden' }}>
      <Container maxWidth="lg">
        <Typography variant="overline" sx={{ color: COLORS.silver, mb: 1.5, display: 'block' }}>
          Technical Skills
        </Typography>
        <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ md: 'flex-end' }} spacing={2}>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, color: '#fff' }}>The Arsenal</Typography>
          <Typography variant="body1" sx={{ color: COLORS.silver, maxWidth: 380, lineHeight: 1.65, fontSize: '0.9375rem' }}>
            Speed, scale, and intelligence — from low-level optimisation to production AI deployment.
          </Typography>
        </Stack>

        <Box
          sx={{
            display: 'grid', alignItems: 'center', mt: { xs: 2, md: 3 }, gap: { xs: 2, md: 6 },
            gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'minmax(0,5fr) minmax(0,6fr)' },
          }}
        >
          <Stage scene="processor" groups={SKILLS} active={active} style={{ height: 'clamp(360px, 46vw, 600px)' }} />

          {/* Rows run top to bottom in the same order as the layers */}
          <Box onMouseLeave={() => setActive(null)}>
            {SKILLS.map(({ category, color, skills }, i) => {
              const on = active === i;
              return (
                <Box
                  key={category}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  sx={{
                    py: 1.75, px: 2.5, borderRadius: '18px',
                    border: `1px solid ${on ? alpha(color, 0.4) : 'transparent'}`,
                    background: on ? alpha(color, 0.09) : 'transparent',
                    opacity: active === null || on ? 1 : 0.55,
                    transition: 'background-color 0.25s ease, border-color 0.25s ease, opacity 0.25s ease',
                  }}
                >
                  <Typography component="h3" sx={{ color, fontWeight: 700, fontSize: '0.9375rem', mb: 0.5 }}>
                    {category}
                  </Typography>
                  <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', columnGap: 2.5, rowGap: 0.25 }}>
                    {skills.map((skill) => (
                      <Box component="li" key={skill} sx={{ color: '#fff', fontWeight: 600, fontSize: { xs: '1rem', md: '1.125rem' }, letterSpacing: '-0.01em', lineHeight: 1.5 }}>
                        {skill}
                      </Box>
                    ))}
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};
