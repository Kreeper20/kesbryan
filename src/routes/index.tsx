import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '../pages/Home'

export const Route = createFileRoute('/')({
  component: Hero,
})

