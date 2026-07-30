import { createFileRoute } from '@tanstack/react-router'
import { Submission } from '../Components/pages/Submission'

export const Route = createFileRoute('/submission')({
  component: Submission,
})

