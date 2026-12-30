import { Box, Button, Card, CardContent, Typography } from '@mui/material'
import { Link } from 'react-router'

// Section headings get a short accent bar in the palette's accent color.
const sectionHeading = {
  position: 'relative',
  pb: 1.5,
  mb: 2.5,
  '&::after': {
    content: '""',
    position: 'absolute',
    left: 0,
    bottom: 0,
    width: 64,
    height: 5,
    borderRadius: 3,
    bgcolor: 'divider',
  },
} as const

// Small rounded label above a heading.
const eyebrow = {
  display: 'inline-block',
  px: 1.5,
  py: 0.5,
  mb: 2,
  borderRadius: 999,
  bgcolor: 'background.default',
  color: 'primary.main',
  fontWeight: 700,
  fontSize: '0.8rem',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  cursor: 'default',
  userSelect: 'none',
} as const

export function HomePage() {
  return (
    <>
      <title>Home · Nick&apos;s SpeakerBox</title>

      {/* Hero: text on the left, image on the right (stacked on phones). */}
      <Box
        component="section"
        sx={{
          position: 'relative',
          overflow: 'hidden',
          display: 'grid',
          gap: 4,
          alignItems: 'center',
          gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' },
          p: { xs: 3, md: 7 },
          mb: { xs: 6, md: 8 },
          borderRadius: 5,
          background: `linear-gradient(135deg, #FFF6E5 0%, #FCE1B4 55%, #FACC7C 100%)`,
          // Decorative circles in the palette's accent and dark colors.
          '&::before, &::after': {
            content: '""',
            position: 'absolute',
            borderRadius: '50%',
            pointerEvents: 'none',
          },
          '&::before': {
            width: 280,
            height: 280,
            top: -120,
            right: -80,
            bgcolor: 'divider',
            opacity: 0.25,
          },
          '&::after': {
            width: 160,
            height: 160,
            bottom: -60,
            left: '45%',
            bgcolor: 'primary.main',
            opacity: 0.12,
          },
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Box component="span" sx={eyebrow}>
            Elite web design
          </Box>
          <Typography variant="h3" component="h1" gutterBottom>
            Welcome to Nick&apos;s SpeakerBox
          </Typography>
          <Typography
            component="p"
            sx={{ fontSize: '1.1rem', color: 'text.primary', mb: 1 }}
          >
            Nick&apos;s SpeakerBox designs and builds websites that look great,
            load fast and help your business grow.
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 3 }}>
            <Button component={Link} to="/services" variant="contained">
              Explore services
            </Button>
            <Button component={Link} to="/contact" variant="outlined">
              Contact us
            </Button>
          </Box>
        </Box>

        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            justifySelf: 'center',
            width: '100%',
            maxWidth: 420,
            p: 2,
            borderRadius: 5,
            bgcolor: 'background.default',
            boxShadow: '0 18px 40px rgba(199, 123, 32, 0.25)',
          }}
        >
          <Box
            component="img"
            src="/images/NickSpeakerBoxLogo.png"
            alt="Nick's SpeakerBox logo"
            sx={{ display: 'block', width: '100%', height: 'auto' }}
          />
        </Box>
      </Box>

      {/* Two feature cards, each with a numbered badge. */}
      <Box
        component="section"
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          mb: { xs: 6, md: 8 },
        }}
      >
        <Card sx={{ p: { xs: 1, md: 2 } }}>
          <CardContent>
            <Box
              sx={{
                width: 48,
                height: 48,
                mb: 2,
                borderRadius: 3,
                display: 'grid',
                placeItems: 'center',
                bgcolor: 'primary.main',
                color: 'background.default',
                fontWeight: 800,
                cursor: 'default',
                userSelect: 'none',
              }}
            >
              01
            </Box>
            <Typography variant="h4" component="h2" sx={sectionHeading}>
              How we are different
            </Typography>
            <Typography component="p">
              We combine careful design thinking with clean, maintainable code,
              so every site looks sharp and keeps performing as your business
              grows.
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ p: { xs: 1, md: 2 } }}>
          <CardContent>
            <Box
              sx={{
                width: 48,
                height: 48,
                mb: 2,
                borderRadius: 3,
                display: 'grid',
                placeItems: 'center',
                bgcolor: 'primary.main',
                color: 'background.default',
                fontWeight: 800,
                cursor: 'default',
                userSelect: 'none',
              }}
            >
              02
            </Box>
            <Typography variant="h4" component="h2" sx={sectionHeading}>
              What we do as elite web designers
            </Typography>
            <Typography component="p">
              We look after the whole journey: research, design, development,
              launch and ongoing care, with a focus on clarity, speed and
              results.
            </Typography>
          </CardContent>
        </Card>
      </Box>

      {/* The Doctor's Voice: text on the left, infographic on the right. */}
      <Box
        component="section"
        sx={{
          display: 'grid',
          gap: 4,
          alignItems: 'center',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          bgcolor: 'background.paper',
          borderRadius: 5,
          p: { xs: 3, md: 6 },
          mb: { xs: 6, md: 8 },
        }}
      >
        <Box>
          <Box component="span" sx={eyebrow}>
            Our approach
          </Box>
          <Typography variant="h4" component="h2" sx={sectionHeading}>
            The Doctor&apos;s Voice
          </Typography>

          <Typography component="p" sx={{ mb: 3 }}>
            Your medical expertise deserves to be heard. We shape your content,
            identity, visibility, authority, growth and patient experience so
            that your voice reaches the people who need it.
          </Typography>
          <Button component={Link} to="/services" variant="contained">
            Explore our services
          </Button>
        </Box>

        <Box
          sx={{
            p: 2,
            borderRadius: 4,
            bgcolor: 'background.default',
            boxShadow: '0 14px 34px rgba(199, 123, 32, 0.18)',
          }}
        >
          <Box
            component="img"
            src="/images/DVInfographic.png"
            alt="Infographic about The Doctor's Voice"
            sx={{
              display: 'block',
              width: '100%',
              height: 'auto',
              borderRadius: 3,
            }}
          />
        </Box>
      </Box>
    </>
  )
}
