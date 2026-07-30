import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '../Components/pages/Hero'

export const Route = createFileRoute('/')({
  component: Hero,
})

