import React, { useMemo, useState } from 'react';
import { Box, Container, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { OpenInNew } from '@mui/icons-material';
import { COLORS } from '../../styles/theme';
import { Stage } from '../three/Stage';
import { useStdlibStats } from '../../hooks/useStdlibStats';

const REPO = 'https://github.com/stdlib-js/stdlib';
const SEARCH = `${REPO}/issues?q=author%3A24archit`;
const SHOWN = 5;

const COLUMNS = [
  { status: 'merged', label: 'PRs merged', color: COLORS.green, path: 'pull', href: `${SEARCH}+is%3Apr+is%3Amerged` },
  { status: 'review', label: 'PRs in review', color: '#FFB340', path: 'pull', href: `${SEARCH}+is%3Apr+is%3Aopen` },
  { status: 'issue', label: 'Issues opened', color: COLORS.blue, path: 'issues', href: `${SEARCH}+is%3Aissue` },
];

export const OpenSource = () => {
  const work = useStdlibStats();
  const [active, setActive] = useState(null);
  const prs = useMemo(() => work.filter(({ status }) => status !== 'issue').slice(-10), [work]);

  return (
    <Box id="open-source" component="section" sx={{ py: { xs: 6, md: 10 }, bgcolor: COLORS.surface, borderTop: `1px solid ${COLORS.border}` }}>
      <Container maxWidth="lg">
        <Typography variant="overline" sx={{ color: COLORS.silver, mb: 1, display: 'block', letterSpacing: '0.1em' }}>
          Public Contributions
        </Typography>
        <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, fontWeight: 700, color: '#fff', mb: { xs: 3, md: 4 } }}>
          Open Source
        </Typography>

        <Box
          sx={{
            borderRadius: '26px', border: `1px solid ${COLORS.border}`, overflow: 'hidden',
            background: `radial-gradient(ellipse 60% 70% at 65% 20%, ${alpha(COLORS.blue, 0.13)}, transparent 70%), #050505`,
          }}
        >
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'minmax(0,4fr) minmax(0,8fr)' }, alignItems: 'center' }}>
            <Box sx={{ p: { xs: 3, md: 4 }, pb: { xs: 0, md: 4 }, pr: { md: 0 } }}>
              <Box component="a" href={REPO} target="_blank" rel="noreferrer" sx={{ display: 'inline-block', mb: 1 }}>
                <Box component="img" src="/logo-stdlib.svg" alt="stdlib" sx={{ width: { xs: 170, md: 210 }, height: 'auto', display: 'block', ml: '-12px' }} />
              </Box>
              <Typography sx={{ color: COLORS.silverLight, lineHeight: 1.6, fontSize: '1rem', mb: 1.5 }}>
                Contributing statistical functions to a numerical library for JavaScript and TypeScript.
              </Typography>
              <Typography sx={{ color: COLORS.silver, fontSize: '0.875rem' }}>Dec 2025 – Present</Typography>
            </Box>
            <Stage scene="git" prs={prs} active={active} style={{ height: 'clamp(220px, 26vw, 340px)' }} />
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'repeat(3, minmax(0,1fr))' }, borderTop: `1px solid ${COLORS.border}` }}>
            {COLUMNS.map(({ status, label, color, path, href }, column) => {
              const items = work.filter((item) => item.status === status);
              return (
                <Box
                  key={status}
                  sx={{
                    p: { xs: 3, md: 4 },
                    borderLeft: { md: column ? `1px solid ${COLORS.border}` : 0 },
                    borderTop: { xs: column ? `1px solid ${COLORS.border}` : 0, md: 0 },
                  }}
                >
                  <Box
                    component="a" href={href} target="_blank" rel="noreferrer"
                    sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, mb: 2, color: '#fff', textDecoration: 'none', '&:hover': { color } }}
                  >
                    <Box component="span" sx={{ fontSize: { xs: '3rem', md: '3.75rem' }, fontWeight: 700, lineHeight: 1, letterSpacing: '-0.05em', color }}>
                      {items.length}
                    </Box>
                    <Box component="span" sx={{ fontSize: '1rem', fontWeight: 600 }}>{label}</Box>
                  </Box>
                  <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
                    {items.slice(-SHOWN).reverse().map((item) => (
                      <li key={item.number}>
                        <Box
                          component="a" href={`${REPO}/${path}/${item.number}`} target="_blank" rel="noreferrer"
                          onMouseEnter={() => status !== 'issue' && setActive(item.number)}
                          onMouseLeave={() => setActive(null)}
                          onFocus={() => status !== 'issue' && setActive(item.number)}
                          onBlur={() => setActive(null)}
                          sx={{
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1.5,
                            minHeight: 44, py: 0.75, mx: -1.5, px: 1.5, borderRadius: '10px',
                            color: COLORS.silverLight, textDecoration: 'none', fontSize: '0.9375rem', fontWeight: 500, lineHeight: 1.35,
                            transition: 'background-color 0.2s ease, color 0.2s ease',
                            '& svg': { fontSize: 15, color: COLORS.silver, flexShrink: 0 },
                            '&:hover, &:focus-visible': { color: '#fff', backgroundColor: alpha(color, 0.12) },
                          }}
                        >
                          {item.title}
                          <OpenInNew />
                        </Box>
                      </li>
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
