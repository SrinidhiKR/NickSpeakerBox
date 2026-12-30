import { Alert, Box, Button, TextField } from '@mui/material'
import { useState, type FormEvent } from 'react'

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // No backend is wired up yet, so the message is not sent anywhere.
    setSubmitted(true)
  }

  return (
    <>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: 'grid', gap: 2, maxWidth: 600 }}
      >
        <TextField label="Name" name="name" autoComplete="name" required />
        <TextField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
        <TextField
          label="Message"
          name="message"
          multiline
          minRows={4}
          required
        />
        <Button
          type="submit"
          variant="contained"
          sx={{ justifySelf: { xs: 'stretch', sm: 'start' } }}
        >
          Send message
        </Button>
      </Box>

      {submitted && (
        <Alert
          variant="filled"
          severity="success"
          sx={{ mt: 3, maxWidth: 600 }}
        >
          Thanks for reaching out. We will be in touch soon.
        </Alert>
      )}
    </>
  )
}
