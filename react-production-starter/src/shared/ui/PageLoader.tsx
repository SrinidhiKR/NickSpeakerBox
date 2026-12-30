import { Container, Typography } from '@mui/material'

export function PageLoader() {
  return (
    <Container sx={{ py: 4 }}>
      <Typography role="status">Loading…</Typography>
    </Container>
  )
}
