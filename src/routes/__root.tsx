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
      {
        title: 'Kesbryan Limited',
        description: "Kesbryan Limited publishes books and produces quality print work in Benin City, Edo State, for readers, schools, businesses, and events."
      },
    ],
  }),
  component: RootComponent,
    notFoundComponent: () => (
      <RootDocument>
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