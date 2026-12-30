import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { Box, Button, Typography } from '@mui/material'
import { Link, useParams } from 'react-router'
import { getServiceById } from '../../../entities/service'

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

export function ServiceDetailPage() {
  const { serviceId } = useParams()
  const service = serviceId ? getServiceById(serviceId) : undefined

  if (!service) {
    return (
      <>
        <title>Service not found · Nick&apos;s SpeakerBox</title>
        <Typography variant="h3" component="h1" gutterBottom>
          Service not found
        </Typography>
        <Button component={Link} to="/services" variant="contained">
          Back to services
        </Button>
      </>
    )
  }

  return (
    <>
      <title>{`${service.title} · Nick's SpeakerBox`}</title>

      <Button
        component={Link}
        to="/services"
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 3 }}
      >
        All services
      </Button>

      {/* Hero: title and summary on the left, picture on the right. */}
      <Box
        component="section"
        sx={{
          position: 'relative',
          overflow: 'hidden',
          display: 'grid',
          gap: 4,
          alignItems: 'center',
          gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' },
          p: { xs: 3, md: 6 },
          mb: { xs: 5, md: 6 },
          borderRadius: 5,
          background:
            'linear-gradient(135deg, #FFF6E5 0%, #FCE1B4 55%, #FACC7C 100%)',
          '&::before': {
            content: '""',
            position: 'absolute',
            width: 240,
            height: 240,
            top: -110,
            right: -70,
            borderRadius: '50%',
            bgcolor: 'divider',
            opacity: 0.25,
            pointerEvents: 'none',
          },
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Box component="span" sx={eyebrow}>
            Service
          </Box>
          <Typography variant="h3" component="h1" gutterBottom>
            {service.title}
          </Typography>
          <Typography sx={{ fontSize: '1.1rem' }}>
            {service.description}
          </Typography>
        </Box>

        {service.image && (
          <Box
            sx={{
              position: 'relative',
              zIndex: 1,
              justifySelf: 'center',
              width: '100%',
              maxWidth: 340,
              p: 2,
              borderRadius: 5,
              bgcolor: 'background.default',
              boxShadow: '0 18px 40px rgba(199, 123, 32, 0.25)',
            }}
          >
            <Box
              component="img"
              src={service.image}
              alt={service.title}
              sx={{ display: 'block', width: '100%', height: 'auto' }}
            />
          </Box>
        )}
      </Box>

      {/* The explanation, one card per paragraph. */}
      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
          mb: { xs: 5, md: 6 },
        }}
      >
        {service.details.map((paragraph, index) => (
          <Box
            key={paragraph}
            sx={{
              p: { xs: 3, md: 4 },
              borderRadius: 4,
              bgcolor: 'background.paper',
              borderLeft: 6,
              borderColor: 'primary.main',
            }}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                mb: 2,
                borderRadius: 2,
                display: 'grid',
                placeItems: 'center',
                bgcolor: 'primary.main',
                color: 'background.default',
                fontWeight: 800,
                cursor: 'default',
                userSelect: 'none',
              }}
            >
              {String(index + 1).padStart(2, '0')}
            </Box>
            <Typography component="p" sx={{ lineHeight: 1.7 }}>
              {paragraph}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Call to action band. */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 3,
          p: { xs: 3, md: 5 },
          borderRadius: 5,
          bgcolor: 'secondary.main',
        }}
      >
        <Box>
          <Typography variant="h5" component="h2" sx={{ fontWeight: 800 }}>
            Ready to work on {service.title.toLowerCase()}?
          </Typography>
          <Typography>
            Tell us about your goals and we will suggest the best next step.
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          <Button component={Link} to="/contact" variant="contained">
            Discuss this service
          </Button>
          <Button component={Link} to="/services" variant="outlined">
            See all services
          </Button>
        </Box>
      </Box>
    </>
  )
}
