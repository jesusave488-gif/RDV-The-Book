import { redirect } from 'next/navigation'

/* La connexion se fait maintenant directement sur la page d'accueil du site. */
export default function ConnexionPage() {
  redirect('/')
}
