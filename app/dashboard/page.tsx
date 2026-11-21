import { redirect } from 'next/navigation'

/* L'ancien tableau de bord est remplacé par l’accueil de l’équipe. */
export default function DashboardPage() {
  redirect('/accueil')
}
