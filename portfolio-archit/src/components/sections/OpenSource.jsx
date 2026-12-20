import React from 'react';
import { Box, Container, Typography, Grid, Stack } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { OpenInNew } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { COLORS } from '../../styles/theme';
import { useStdlibStats } from '../../hooks/useStdlibStats';

const SEARCH = 'https://github.com/stdlib-js/stdlib/issues?q=author%3A24archit';

export const OpenSource = () => {
  const { opened, merged, issues, entropyMerged } = useStdlibStats();

  const stats = [
    { value: opened, label: 'PRs opened', href: `${SEARCH}+is%3Apr` },
    { value: merged, label: 'PRs merged', href: `${SEARCH}+is%3Apr+is%3Amerged` },
    { value: issues, label: 'Issues opened', href: `${SEARCH}+is%3Aissue` },
  ];

  const contributions = [
    {
      title: 'Hypergeometric entropy in JavaScript and C',
      status: entropyMerged ? 'Merged' : 'In review',
      href: 'https://github.com/stdlib-js/stdlib/pull/10041',
      color: entropyMerged ? COLORS.green : COLORS.gold,
    },
    {
      title: 'C refactors across 5 packages',
      status: 'Merged',
      href: 'https://github.com/stdlib-js/stdlib/pulls?q=is%3Apr+is%3Amerged+author%3A24archit+constants%2Ffloat64%2Fnan',
      color: COLORS.green,
    },
  ];

  return (
    <Box id="open-source" component="section" sx={{ py: { xs: 5, md: 7 }, bgcolor: COLORS.surface, borderTop: `1px solid ${COLORS.border}` }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 5 }}>
          <Typography variant="overline" sx={{ color: COLORS.silver, mb: 1, display: 'block', letterSpacing: '0.1em' }}>
            Public Contributions
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, fontWeight: 700, color: '#fff' }}>
            Open Source
          </Typography>
        </Box>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <Box
            sx={{
              background: `radial-gradient(circle at top left, ${alpha(COLORS.blue, 0.12)} 0%, transparent 55%), #050505`,
              borderRadius: '22px',
              border: `1px solid ${COLORS.border}`,
              p: { xs: 3, md: 4 },
            }}
          >
            <Grid container spacing={{ xs: 3, md: 5 }} alignItems="center">
              {/* Library */}
              <Grid size={{ xs: 12, md: 5 }}>
                <Box
                  component="a"
                  href="https://github.com/stdlib-js/stdlib"
                  target="_blank"
                  rel="noreferrer"
                  sx={{ display: 'inline-block', mb: 1 }}
                >
                  <Box
                    component="img"
                    src="/logo-stdlib.svg"
                    alt="stdlib"
                    sx={{ width: { xs: 170, md: 195 }, height: 'auto', display: 'block', ml: '-12px' }}
                  />
                </Box>
                <Typography variant="body2" sx={{ color: COLORS.silver, lineHeight: 1.65, fontSize: '0.9375rem' }}>
                  Contributing statistical functions to a numerical library for JavaScript and TypeScript.
                </Typography>
              </Grid>

              {/* Contributions */}
              <Grid size={{ xs: 12, md: 7 }}>
                <Stack spacing={1.5}>
                  {contributions.map((item) => (
                    <Box
                      key={item.title}
                      component="a"
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 2,
                        textDecoration: 'none',
                        background: COLORS.surface1,
                        border: `1px solid ${COLORS.border}`,
                        borderRadius: '16px',
                        p: 2.25,
                        transition: 'all 0.25s ease',
                        '&:hover, &:focus-visible': {
                          borderColor: alpha(item.color, 0.4),
                          transform: 'translateY(-2px)',
                        },
                      }}
                    >
                      <Box>
                        <Typography sx={{ fontWeight: 700, color: '#fff', fontSize: '0.9375rem', lineHeight: 1.35, mb: 0.5 }}>
                          {item.title}
                        </Typography>
                        <Typography sx={{ fontWeight: 600, color: item.color, fontSize: '0.8125rem' }}>
                          {item.status}
                        </Typography>
                      </Box>
                      <OpenInNew sx={{ fontSize: 16, color: COLORS.silver, flexShrink: 0 }} />
                    </Box>
                  ))}
                </Stack>
              </Grid>
            </Grid>

            {/* Period and stats */}
            <Grid
              container
              spacing={{ xs: 2.5, md: 5 }}
              alignItems="center"
              sx={{ mt: { xs: 3.5, md: 4 }, pt: { xs: 3, md: 3.5 }, borderTop: `1px solid ${COLORS.border}` }}
            >
              <Grid size={{ xs: 12, md: 5 }}>
                <Typography sx={{ fontSize: '1rem', fontWeight: 600, color: COLORS.silverLight }}>
                  Dec 2025 – Present
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, md: 7 }}>
                <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1 }}>
                  {stats.map((stat) => (
                    <Box
                      key={stat.label}
                      component="a"
                      href={stat.href}
                      target="_blank"
                      rel="noreferrer"
                      sx={{ textDecoration: 'none', '&:hover p:first-of-type': { color: COLORS.blue } }}
                    >
                      <Typography sx={{ fontSize: '1.75rem', fontWeight: 700, color: '#fff', lineHeight: 1.1, transition: 'color 0.2s ease' }}>
                        {stat.value}
                      </Typography>
                      <Typography sx={{ fontSize: '0.8125rem', color: COLORS.silver, mt: 0.5 }}>
                        {stat.label}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Grid>
            </Grid>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};
