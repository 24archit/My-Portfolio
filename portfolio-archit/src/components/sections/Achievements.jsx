import React, { useState } from 'react';
import {
  Box, Container, Typography, Grid, Stack, Chip, Dialog, IconButton,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import { Verified, ZoomIn, Close } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { COLORS } from '../../styles/theme';

const FEATURED_HONORS = [
  {
    title: "AIR 10 @ Naukri EROH'26",
    subtitle: "Engineers' Ring of Honour 2026 · Naukri Campus × ZS",
    badge: 'AIR 10 · Top 0.01%',
    date: '07 Dec 2026',
    certId: '6b169b2ea7578b32dc0db84e',
    image: '/naukri_campus_engineers_ring_of_honour_26_page-0001.jpg',
    imageAlt: "Naukri Campus Engineers' Ring of Honour 2026 Certificate — Archit Mishra",
    desc: "Secured AIR 10 out of ~130,000+ participants nationwide (Top 0.01% of engineers across IITs, NITs, IIITs, and BITS). Recognized among 16 Naukri Campus Scholars with a 1-semester academic fee scholarship.",
    highlights: ['AIR 10 / 130,000+', 'Top 0.01% Nationwide', '1-Semester Scholarship', '16 Campus Scholars'],
    color: COLORS.gold,
  },
  {
    title: 'Flipkart GRiD 8.0 — National Semi-Finalist',
    subtitle: 'Prompt the Future · Flipkart Early Careers',
    badge: 'National Semi-Finalist',
    date: '25 Sep 2026',
    certId: null,
    image: '/image.png',
    imageAlt: 'Flipkart GRiD 8.0 National Semi-Finalist Certificate — Archit Mishra',
    desc: 'Achieved National Semi-Finalist status in Flipkart GRiD 8.0 ("Prompt the Future"), representing IIIT Bhubaneswar in Flipkart\'s premier national engineering challenge.',
    highlights: ['National Semi-Finalist', 'Prompt the Future', 'IIIT Bhubaneswar'],
    color: COLORS.blue,
  },
];

export const Achievements = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <Box id="achievements" component="section" sx={{ py: { xs: 6, md: 8 }, bgcolor: COLORS.surface }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'flex-end' }}
          sx={{ mb: 7 }}
          spacing={2}
        >
          <Box>
            <Typography variant="overline" sx={{ color: COLORS.silver, mb: 1.5, display: 'block', letterSpacing: '0.1em' }}>
              National Recognition &amp; Credentials
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, color: '#fff' }}>
              Honors &amp; Certificates
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: COLORS.silverDark, maxWidth: 320 }}>
            Click any certificate to inspect the verified credential.
          </Typography>
        </Stack>

        <Grid container spacing={3}>
          {FEATURED_HONORS.map((item, i) => (
            <Grid size={{ xs: 12, md: 6 }} key={item.title}>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                style={{ height: '100%' }}
              >
                <Box
                  sx={{
                    height: '100%',
                    background: '#050505',
                    border: `1px solid rgba(255,255,255,0.06)`,
                    borderRadius: '24px',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    transition: 'border-color 0.35s ease, transform 0.35s ease, box-shadow 0.35s ease',
                    '&:hover': {
                      borderColor: alpha(item.color, 0.38),
                      transform: 'translateY(-4px)',
                      boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 32px ${alpha(item.color, 0.1)}`,
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      background: `radial-gradient(circle at top right, ${alpha(item.color, 0.12)} 0%, transparent 65%)`,
                      pointerEvents: 'none',
                    }}
                  />

                  {/* Certificate Preview */}
                  <Box
                    onClick={() => setSelectedCert(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedCert(item);
                      }
                    }}
                    aria-label={`View ${item.title} certificate`}
                    sx={{
                      position: 'relative',
                      width: '100%',
                      aspectRatio: '16 / 10',
                      bgcolor: '#0B0B0D',
                      borderBottom: `1px solid ${COLORS.border}`,
                      overflow: 'hidden',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      '&:hover .cert-img': { transform: 'scale(1.03)' },
                      '&:hover .cert-overlay': { opacity: 1 },
                    }}
                  >
                    <Box
                      component="img"
                      src={item.image}
                      alt={item.imageAlt}
                      className="cert-img"
                      loading="lazy"
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        p: 1.5,
                        transition: 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    />
                    <Box
                      className="cert-overlay"
                      sx={{
                        position: 'absolute',
                        inset: 0,
                        bgcolor: 'rgba(0,0,0,0.45)',
                        backdropFilter: 'blur(2px)',
                        opacity: 0,
                        transition: 'opacity 0.25s ease',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1}
                        sx={{
                          px: 2,
                          py: 1,
                          borderRadius: '980px',
                          bgcolor: 'rgba(17,17,17,0.9)',
                          border: `1px solid ${alpha(item.color, 0.5)}`,
                          color: '#fff',
                        }}
                      >
                        <ZoomIn sx={{ fontSize: 18, color: item.color }} />
                        <Typography sx={{ fontSize: '0.8125rem', fontWeight: 600 }}>
                          View Certificate
                        </Typography>
                      </Stack>
                    </Box>
                  </Box>

                  {/* Body */}
                  <Box sx={{ p: { xs: 3.5, md: 4 }, flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 1 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={1} sx={{ mb: 2 }}>
                      <Chip
                        icon={<Verified sx={{ fontSize: '15px !important', color: `${item.color} !important` }} />}
                        label={item.badge}
                        size="small"
                        sx={{
                          background: alpha(item.color, 0.12),
                          color: item.color,
                          border: `1px solid ${alpha(item.color, 0.28)}`,
                          fontWeight: 700,
                          fontSize: '0.75rem',
                        }}
                      />
                      <Typography
                        variant="caption"
                        sx={{
                          color: COLORS.silverDark,
                          fontFamily: '"Fira Code", monospace',
                          fontWeight: 600,
                          letterSpacing: '0.04em',
                        }}
                      >
                        {item.date}
                      </Typography>
                    </Stack>

                    <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff', fontSize: '1.375rem', mb: 0.5 }}>
                      {item.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: item.color, fontWeight: 600, mb: 2, fontSize: '0.875rem' }}>
                      {item.subtitle}
                    </Typography>

                    <Typography variant="body2" sx={{ color: COLORS.silver, lineHeight: 1.7, mb: 3, flexGrow: 1, fontSize: '0.9375rem' }}>
                      {item.desc}
                    </Typography>

                    <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: item.certId ? 2.5 : 0 }}>
                      {item.highlights.map((tag) => (
                        <Box
                          key={tag}
                          sx={{
                            px: 1.5,
                            py: 0.5,
                            borderRadius: '980px',
                            background: 'rgba(255,255,255,0.03)',
                            border: `1px solid ${COLORS.border}`,
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            color: COLORS.silverLight,
                          }}
                        >
                          {tag}
                        </Box>
                      ))}
                    </Stack>

                    {item.certId && (
                      <Typography
                        variant="caption"
                        sx={{
                          color: COLORS.silverDark,
                          fontFamily: '"Fira Code", monospace',
                          pt: 2,
                          borderTop: `1px solid ${COLORS.border}`,
                          display: 'block',
                        }}
                      >
                        Certificate ID: {item.certId}
                      </Typography>
                    )}
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Dialog
        open={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            bgcolor: '#0A0A0C',
            border: `1px solid ${COLORS.border}`,
            borderRadius: '20px',
            overflow: 'hidden',
          },
        }}
      >
        {selectedCert && (
          <Box sx={{ position: 'relative', p: { xs: 2, md: 3 } }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
              <Box>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  {selectedCert.title}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.silver }}>
                  {selectedCert.subtitle} · {selectedCert.date}
                  {selectedCert.certId ? ` · ID: ${selectedCert.certId}` : ''}
                </Typography>
              </Box>
              <IconButton onClick={() => setSelectedCert(null)} aria-label="Close certificate preview" sx={{ color: COLORS.silver }}>
                <Close />
              </IconButton>
            </Stack>
            <Box
              component="img"
              src={selectedCert.image}
              alt={selectedCert.imageAlt}
              sx={{
                width: '100%',
                maxHeight: '75vh',
                objectFit: 'contain',
                borderRadius: '12px',
                bgcolor: '#000',
              }}
            />
          </Box>
        )}
      </Dialog>
    </Box>
  );
};
