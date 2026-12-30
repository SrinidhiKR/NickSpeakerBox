import MenuIcon from '@mui/icons-material/Menu'
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
} from '@mui/material'
import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { navItems } from '../model/navigation'

// Pill-shaped link. The current page gets a filled dark pill.
const navLinkSx = {
  px: 2,
  py: 1,
  borderRadius: 999,
  color: 'primary.main',
  fontWeight: 700,
  '&:hover': { bgcolor: 'background.default' },
  '&.active': {
    bgcolor: 'primary.main',
    color: 'background.default',
    '&:hover': { bgcolor: 'primary.dark' },
  },
} as const

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <AppBar
        position="sticky"
        component="header"
        elevation={0}
        sx={{
          bgcolor: 'secondary.main',
          color: 'primary.main',
          boxShadow: '0 8px 24px rgba(199, 123, 32, 0.22)',
        }}
      >
        <Container>
          <Toolbar disableGutters sx={{ minHeight: { xs: 72, md: 84 } }}>
            <Box
              component={Link}
              to="/"
              aria-label="Nick's SpeakerBox home"
              sx={{
                flexGrow: 1,
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'none',
              }}
            >
              <Box
                sx={{
                  p: 0.5,
                  borderRadius: 3,
                  bgcolor: 'background.default',
                  boxShadow: '0 4px 12px rgba(199, 123, 32, 0.2)',
                  transition: 'transform 0.2s ease',
                  '&:hover': { transform: 'scale(1.05)' },
                }}
              >
                <Box
                  component="img"
                  src="/images/NickSpeakerBoxLogo.png"
                  alt=""
                  sx={{
                    display: 'block',
                    height: { xs: 52, md: 60 },
                    width: 'auto',
                  }}
                />
              </Box>
            </Box>

            {/* Wide screens: inline pill links. */}
            <Box
              component="nav"
              aria-label="Main"
              sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}
            >
              {navItems.map((item) => (
                <Button
                  key={item.to}
                  component={NavLink}
                  to={item.to}
                  sx={navLinkSx}
                >
                  {item.label}
                </Button>
              ))}
            </Box>

            {/* Small screens: menu button that opens a drawer. */}
            <IconButton
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              sx={{
                display: { xs: 'inline-flex', md: 'none' },
                color: 'primary.main',
                bgcolor: 'background.default',
                borderRadius: 3,
                p: 1.25,
                '&:hover': { bgcolor: 'background.paper' },
              }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 280,
              borderTopLeftRadius: 24,
              borderBottomLeftRadius: 24,
              bgcolor: 'background.default',
            },
          },
        }}
      >
        <Box sx={{ p: 2.5 }}>
          <Box
            component="img"
            src="/images/NickSpeakerBoxLogo.png"
            alt="Nick's SpeakerBox"
            sx={{ display: 'block', height: 64, width: 'auto', mb: 2 }}
          />
          <nav aria-label="Mobile">
            <List disablePadding>
              {navItems.map((item) => (
                <ListItemButton
                  key={item.to}
                  component={NavLink}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  sx={{
                    ...navLinkSx,
                    mb: 1,
                    borderRadius: 3,
                    '&.active': navLinkSx['&.active'],
                  }}
                >
                  <ListItemText primary={item.label} />
                </ListItemButton>
              ))}
            </List>
          </nav>
        </Box>
      </Drawer>
    </>
  )
}
