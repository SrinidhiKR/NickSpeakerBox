import { CssBaseline, ThemeProvider } from '@mui/material'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { routes } from './app/router/routes'
import { makeStore } from './app/store'
import { theme } from './app/styles/theme'
import './app/styles/index.css'
import { reportError } from './shared/lib/reportError'

const store = makeStore()
const router = createBrowserRouter(routes)

createRoot(document.getElementById('root')!, {
  onUncaughtError: reportError,
}).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
    </ThemeProvider>
  </StrictMode>,
)
