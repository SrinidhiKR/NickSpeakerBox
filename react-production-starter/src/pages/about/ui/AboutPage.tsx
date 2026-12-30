import { Typography } from '@mui/material'

export function AboutPage() {
  return (
    <>
      <title>About us · Nick&apos;s SpeakerBox</title>
      <Typography variant="h3" component="h1" gutterBottom>
        About us
      </Typography>
      <Typography component="p" sx={{ mb: 2 }}>
        Nick&apos;s SpeakerBox is a placeholder for a short story about who we
        are and what we care about.
      </Typography>
      <Typography component="p" sx={{ mb: 2 }}>
        Replace this text with your own mission, background and the people
        behind the work.
      </Typography>
    </>
  )
}
