import { createFileRoute } from '@tanstack/react-router'
import { Books } from '../Components/pages/Books'

export const Route = createFileRoute('/books')({
  component: Books,
})
