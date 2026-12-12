import React from 'react';
import { Box, Container, Typography, Grid, Stack } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { School, MenuBook } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { COLORS } from '../../styles/theme';

const ORANGE = '#FF9F0A';

const EDUCATION = [
  {
    institution: 'IIIT Bhubaneswar',
    degree: 'Bachelor of Technology (B.Tech), Computer Science and Engineering',
    period: 'August 2023 – August 2027',
    highlight: 'CGPA: 8.43 (till 6th semester)',
    icon: <School sx={{ fontSize: 19 }} />,
    color: COLORS.green,
    secondaryColor: ORANGE,
  },
  {
    institution: 'ODM Public School',
    degree: 'Senior Secondary Education (Class 12, CBSE), Science',
    period: 'April 2021 – March 2023',
    highlight: 'Score: 93.8%',
    icon: <MenuBook sx={{ fontSize: 19 }} />,
    color: COLORS.red,
  },
  {
    institution: 'V.S Vidyalaya',
    degree: 'Secondary Education (Class 10, CBSE)',
    period: 'April 2020 – March 2021',
    highlight: 'Score: 93.8%',
    icon: <MenuBook sx={{ fontSize: 19 }} />,
    color: COLORS.blue,
  },
];

export const Education = () => (
  <Box id="education" component="section" sx={{ py: { xs: 5, md: 7 }, bgcolor: COLORS.black }}>
    <Container maxWidth="lg">
      <Box sx={{ mb: 7 }}>
        <Typography variant="overline" sx={{ color: COLORS.silver, mb: 1.5, display: 'block', letterSpacing: '0.1em' }}>
          Academic Background
        </Typography>
        <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, color: '#fff' }}>
          Education
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {EDUCATION.map((edu, i) => (
          <Grid size={{ xs: 12, md: 4 }} key={edu.institution}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ height: '100%' }}
            >
              <Box
                sx={{
                  height: '100%',
                  background: '#050505',
                  border: `1px solid rgba(255,255,255,0.06)`,
                  borderRadius: '24px',
                  p: { xs: 3.5, md: 4 },
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.35s ease, border-color 0.35s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: alpha(edu.secondaryColor || edu.color, 0.42),
                  },
                }}
              >
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background: edu.secondaryColor
                      ? `radial-gradient(circle at top right, ${alpha(edu.color, 0.16)} 0%, transparent 60%), radial-gradient(circle at bottom left, ${alpha(edu.secondaryColor, 0.14)} 0%, transparent 60%)`
                      : `radial-gradient(circle at top right, ${alpha(edu.color, 0.14)} 0%, transparent 65%)`,
                    pointerEvents: 'none',
                  }}
                />

                <Box sx={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={1.5} sx={{ mb: 3 }}>
                    <Box
                      sx={{
                        width: 46,
                        height: 46,
                        borderRadius: '14px',
                        background: edu.secondaryColor
                          ? `linear-gradient(135deg, ${alpha(edu.color, 0.18)}, ${alpha(edu.secondaryColor, 0.18)})`
                          : alpha(edu.color, 0.12),
                        border: `1px solid ${alpha(edu.secondaryColor || edu.color, 0.3)}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: edu.color,
                      }}
                    >
                      {edu.icon}
                    </Box>
                    <Typography
                      variant="caption"
                      sx={{
                        color: COLORS.silverDark,
                        fontFamily: '"Fira Code", monospace',
                        fontWeight: 600,
                        letterSpacing: '0.04em',
                      }}
                    >
                      {edu.period}
                    </Typography>
                  </Stack>

                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff', fontSize: '1.125rem', mb: 0.75, lineHeight: 1.3 }}>
                    {edu.institution}
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.silver, lineHeight: 1.6, mb: 3, flexGrow: 1, fontSize: '0.9rem' }}>
                    {edu.degree}
                  </Typography>

                  <Box
                    sx={{
                      pt: 2,
                      borderTop: `1px solid ${COLORS.border}`,
                    }}
                  >
                    <Typography
                      sx={
                        edu.secondaryColor
                          ? {
                              fontWeight: 700,
                              fontSize: '0.84375rem',
                              fontFamily: '"Fira Code", monospace',
                              background: `linear-gradient(90deg, ${edu.color}, ${edu.secondaryColor})`,
                              WebkitBackgroundClip: 'text',
                              WebkitTextFillColor: 'transparent',
                              display: 'inline-block',
                            }
                          : {
                              color: edu.color,
                              fontWeight: 700,
                              fontSize: '0.84375rem',
                              fontFamily: '"Fira Code", monospace',
                            }
                      }
                    >
                      {edu.highlight}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Container>
  </Box>
);
