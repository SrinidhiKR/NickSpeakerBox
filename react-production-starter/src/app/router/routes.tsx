import type { RouteObject } from 'react-router'
import { HomePage } from '../../pages/home'
import { AppLayout } from '../layout/AppLayout'
import { PageLoader, RouteError } from '../../shared/ui'

export const routes: RouteObject[] = [
  {
    path: '/',
    Component: AppLayout,
    ErrorBoundary: RouteError,
    HydrateFallback: PageLoader,
    children: [
      {
        // Errors from pages render here, so the header stays usable.
        ErrorBoundary: RouteError,
        children: [
          { index: true, Component: HomePage },
          {
            // Loaded on demand. Use this pattern for pages beyond the first.
            path: 'services',
            lazy: async () => {
              const { ServicesPage } = await import('../../pages/services')
              return { Component: ServicesPage }
            },
          },
          {
            path: 'services/:serviceId',
            lazy: async () => {
              const { ServiceDetailPage } =
                await import('../../pages/service-detail')
              return { Component: ServiceDetailPage }
            },
          },
          {
            path: 'about',
            lazy: async () => {
              const { AboutPage } = await import('../../pages/about')
              return { Component: AboutPage }
            },
          },
          {
            path: 'contact',
            lazy: async () => {
              const { ContactPage } = await import('../../pages/contact')
              return { Component: ContactPage }
            },
          },
          {
            path: '*',
            lazy: async () => {
              const { NotFoundPage } = await import('../../pages/not-found')
              return { Component: NotFoundPage }
            },
          },
        ],
      },
    ],
  },
]
