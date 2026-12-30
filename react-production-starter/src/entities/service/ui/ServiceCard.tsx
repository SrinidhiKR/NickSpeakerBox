import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Typography,
} from '@mui/material'
import { Link } from 'react-router'
import type { Service } from '../model/services'

type ServiceCardProps = {
  service: Service
  /** Optional page to link to, e.g. the services tab with an anchor. */
  to?: string
  actionLabel?: string
}

export function ServiceCard({
  service,
  to,
  actionLabel = 'Learn more',
}: ServiceCardProps) {
  return (
    <Card
      id={service.id}
      variant="outlined"
      // Keeps anchored cards clear of the sticky header.
      sx={{
        scrollMarginTop: 96,
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        '&:hover': {
          transform: 'translateY(-6px)',
          boxShadow: '0 16px 36px rgba(199, 123, 32, 0.25)',
        },
      }}
    >
      {service.image && (
        <CardMedia
          component="img"
          image={service.image}
          alt={service.title}
          sx={{
            height: 180,
            objectFit: 'contain',
            bgcolor: 'background.default',
            p: 2,
          }}
        />
      )}
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h5" component="h3" gutterBottom>
          {service.title}
        </Typography>
        <Typography color="text.secondary">{service.description}</Typography>
      </CardContent>
      {to && (
        <CardActions>
          <Button
            component={Link}
            to={to}
            variant="contained"
            size="small"
            endIcon={<ArrowForwardIcon />}
          >
            {actionLabel}
          </Button>
        </CardActions>
      )}
    </Card>
  )
}
