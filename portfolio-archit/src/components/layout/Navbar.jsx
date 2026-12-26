import React, { useState, useEffect } from 'react';
import {
  AppBar, Toolbar, Typography, Container, Box,
  Button, IconButton, Drawer, List, ListItem, ListItemButton,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { motion, useScroll } from 'framer-motion';
import { COLORS } from '../../styles/theme';
import { useActiveSection } from '../../hooks/useActiveSection';

const NAV_LINKS = [
  { label: 'Milestones', id: 'journey' },
  { label: 'Experience', id: 'experience' },
  { label: 'Education',  id: 'education' },
  { label: 'Honors',     id: 'achievements' },
  { label: 'Projects',   id: 'projects' },
  { label: 'Open Source', id: 'open-source' },
  { label: 'Skills',     id: 'skills' },
];

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
};

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const active = useActiveSection();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: scrolled ? 'rgba(0,0,0,0.75)' : 'rgba(0,0,0,0.4)',
          backdropFilter: 'saturate(180%) blur(24px)',
          borderBottom: `1px solid ${scrolled ? COLORS.border : 'transparent'}`,
          transition: 'all 0.3s ease',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ height: 60, justifyContent: 'space-between' }}>
            {/* Logo */}
            <Typography
              component="a"
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('hero');
              }}
              sx={{
                textDecoration: 'none',
                fontWeight: 700,
                color: '#fff',
                fontFamily: '"Fira Code", monospace',
                fontSize: '1.0625rem',
                letterSpacing: '-0.02em',
                transition: 'opacity 0.2s',
                '&:hover': { opacity: 0.65 },
              }}
            >
              <Box component="span" sx={{ color: COLORS.silver }}>&lt;</Box>
              Archit
              <Box component="span" sx={{ color: COLORS.silver }}>/&gt;</Box>
            </Typography>

            {/* Desktop links */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.5 }}>
              {NAV_LINKS.map(({ label, id }) => (
                <Button
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(id);
                  }}
                  aria-current={active === id ? 'location' : undefined}
                  sx={{
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    color: active === id ? '#fff' : COLORS.silver,
                    background: active === id ? 'rgba(255,255,255,0.09)' : 'transparent',
                    px: { md: 1.25, lg: 2 },
                    whiteSpace: 'nowrap',
                    py: 0.75,
                    borderRadius: '980px',
                    '&:hover': { background: 'rgba(255,255,255,0.07)', color: '#fff' },
                  }}
                >
                  {label}
                </Button>
              ))}
              <Button
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact');
                }}
                variant="contained"
                size="small"
                sx={{ ml: 1.5, px: 2.5, py: 0.875, fontSize: '0.875rem' }}
              >
                Contact
              </Button>
            </Box>

            {/* Mobile */}
            <IconButton
              sx={{ display: { md: 'none' }, color: '#fff' }}
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute', left: 0, right: 0, bottom: -1, height: 2,
            transformOrigin: '0 50%', scaleX: scrollYProgress,
            background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.accent}, ${COLORS.purple})`,
          }}
        />
      </AppBar>

      {/* Mobile drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            background: 'rgba(10,10,10,0.95)',
            backdropFilter: 'blur(24px)',
            borderLeft: `1px solid ${COLORS.border}`,
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 2 }}>
          <IconButton onClick={() => setMobileOpen(false)} sx={{ color: COLORS.silver }} aria-label="Close navigation menu">
            <CloseIcon />
          </IconButton>
        </Box>
        <List>
          {NAV_LINKS.map(({ label, id }) => (
            <ListItem key={id} disablePadding>
              <ListItemButton
                component="a"
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(id);
                }}
                sx={{
                  px: 3,
                  py: 1.5,
                  fontWeight: 500,
                  color: COLORS.silver,
                  fontFamily: '"Inter", sans-serif',
                  fontSize: '1rem',
                  '&:hover': { color: '#fff' },
                }}
              >
                {label}
              </ListItemButton>
            </ListItem>
          ))}
          <ListItem sx={{ px: 3, pt: 2 }}>
            <Button
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              variant="contained"
              fullWidth
            >
              Contact
            </Button>
          </ListItem>
        </List>
      </Drawer>
    </>
  );
};
