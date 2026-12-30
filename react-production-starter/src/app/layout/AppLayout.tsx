import { Box, Container, Typography } from '@mui/material'
import { Link, Outlet, ScrollRestoration } from 'react-router'
import { Header } from '../../widgets/header'

const currentYear = new Date().getFullYear()

const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About us', to: '/about' },
  { label: 'Contact us', to: '/contact' },
]

/** Shell shared by every page: the header, then the page inside <main>. */
export function AppLayout() {
  return (
    // Full-height column: the main content grows, so the footer always
    // sits at the bottom of the screen, even on short pages.
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <Container
        component="main"
        id="main"
        sx={{ flexGrow: 1, py: { xs: 2, md: 4 } }}
      >
        <Outlet />
      </Container>
      <Box
        component="footer"
        sx={{ bgcolor: 'secondary.main', color: 'text.primary', mt: 6, py: 4 }}
      >
        <Container
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            gap: 2,
          }}
        >
          <Typography sx={{ fontWeight: 700 }}>
            © {currentYear} Nick&apos;s SpeakerBox
          </Typography>
          <Box
            component="nav"
            aria-label="Footer"
            sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}
          >
            {footerLinks.map((item) => (
              <Box
                key={item.to}
                component={Link}
                to={item.to}
                sx={{
                  color: 'inherit',
                  textDecoration: 'none',
                  '&:hover': { textDecoration: 'underline' },
                }}
              >
                {item.label}
              </Box>
            ))}
          </Box>
        </Container>
      </Box>
      <ScrollRestoration />
    </Box>
  )
}
