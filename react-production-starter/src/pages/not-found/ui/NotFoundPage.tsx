import { Button, Typography } from '@mui/material'
import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <>
      <title>Page not found · Nick&apos;s SpeakerBox</title>
      <Typography variant="h3" component="h1" gutterBottom>
        Page not found
      </Typography>
      <Button component={Link} to="/" variant="contained">
        Go to the home page
      </Button>
    </>
  )
}
