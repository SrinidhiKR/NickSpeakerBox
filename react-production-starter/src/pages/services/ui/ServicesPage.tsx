import { Box, Typography } from '@mui/material'
import { ServiceCard, services } from '../../../entities/service'

export function ServicesPage() {
  return (
    <>
      <title>Services · Nick&apos;s SpeakerBox</title>
      <Typography variant="h3" component="h1" gutterBottom>
        Services
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
          },
        }}
      >
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            to={`/services/${service.id}`}
            actionLabel="View details"
          />
        ))}
      </Box>
    </>
  )
}
