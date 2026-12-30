import { Button, Container, Typography } from '@mui/material'
import { useEffect } from 'react'
import { useRouteError } from 'react-router'
import { reportError } from '../lib/reportError'

export function RouteError() {
  const error = useRouteError()

  useEffect(() => {
    reportError(error)
  }, [error])

  return (
    <Container role="alert" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Something went wrong
      </Typography>
      <Typography sx={{ mb: 2 }}>
        Please reload the page. If the problem continues, try again later.
      </Typography>
      <Button variant="contained" onClick={() => window.location.reload()}>
        Reload
      </Button>
    </Container>
  )
}
