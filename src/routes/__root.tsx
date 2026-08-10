// src/routes/__root.tsx
import type { ReactNode } from 'react'
import '../index.css'

import {
  Outlet,
  createRootRoute,
  HeadContent,
  Scripts,
} from '@tanstack/react-router'
import { Header } from '../Components/layout/Header'
import { Footer } from '../Components/layout/Footer'
import { Helmet } from 'react-helmet-async'


export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
    ],
    links: [
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    ],
  }),
  component: RootComponent,
    notFoundComponent: () => (
      <RootDocument>
        <Helmet>
          <title>Page Not Found | Kesbryan Limited</title>
        </Helmet>
        <h1>404 - Not Found</h1>
      </RootDocument>
    ),

})

function RootComponent() {
  return (
    <RootDocument>
        <Header />
      <Outlet />
      <Footer />
    </RootDocument>
  )
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}