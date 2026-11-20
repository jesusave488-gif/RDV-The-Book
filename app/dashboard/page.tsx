import { redirect } from 'next/navigation'

/* L'ancien tableau de bord est remplacé par le Calendrier. */
export default function DashboardPage() {
  redirect('/calendrier')
}
