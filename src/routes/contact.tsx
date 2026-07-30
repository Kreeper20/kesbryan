import { createFileRoute } from '@tanstack/react-router'
import { Contact } from '../Components/pages/Contact'

export const Route = createFileRoute('/contact')({
  component: Contact,
})