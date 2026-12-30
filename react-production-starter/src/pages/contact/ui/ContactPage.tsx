import { Typography } from '@mui/material'
import { ContactForm } from '../../../features/contact-form'

export function ContactPage() {
  return (
    <>
      <title>Contact us · Nick&apos;s SpeakerBox</title>
      <Typography variant="h3" component="h1" gutterBottom>
        Contact us
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Send us a message and we will get back to you.
      </Typography>
      <ContactForm />
    </>
  )
}
