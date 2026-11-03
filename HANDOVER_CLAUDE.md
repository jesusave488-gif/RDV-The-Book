# 📋 DOSSIER DE TRANSMISSION COMPLET : PROJET "RDV THE APP"
> **Document de référence pour Claude, l'équipe et les parties prenantes**  
> **Dernière mise à jour :** Novembre 2026  
> **Dépôt Git :** [https://github.com/jesusave488-gif/RDV-Platform.git](https://github.com/jesusave488-gif/RDV-Platform.git) (Branche `main`)  
> **Environnement de développement :** Next.js 16.3.3 / React 19 / TypeScript 5.7 / Tailwind CSS v4 / Turbopack

---

## 🧭 SOMMAIRE
1. [C'est quoi exactement "Le RDV" ? (Explication claire & accessible)](#1-cest-quoi-exactement-le-rdv-)
2. [Les 2 facettes de l'écosystème RDV](#2-les-2-facettes-de-lécosystème-rdv)
3. [Ce qui a déjà été fait (Bilan complet des réalisations)](#3-ce-qui-a-déjà-été-fait-)
4. [Où on en est aujourd'hui (État des lieux précis)](#4-où-on-en-est-aujourdhui-)
5. [Stack technique, architecture & règles impératives](#5-stack-technique-architecture--règles-impératives)
6. [Feuille de route & Checklist pour Claude (Prochaines étapes)](#6-feuille-de-route--checklist-pour-claude)

---

## 1. 🎯 C'EST QUOI EXACTEMENT "LE RDV" ?

### L'Histoire & le Contexte
Historiquement, **"Le RDV"** (abréviation de *"Le Rendez-Vous"*) est le **guide annuel de méditation biblique quotidien pour la jeunesse** le plus connu et le plus diffusé dans le monde protestant et évangélique francophone.

Il est édité et publié par la **Ligue pour la Lecture de la Bible (LLB)** — connue à l'international sous le nom de *Scripture Union*, une organisation chrétienne centenaire présente dans plus de 120 pays.

En **Afrique Francophone**, la Ligue rassemble **14 pays partenaires** :
- 🇧🇯 **Bénin** (LLB Bénin - Cotonou)
- 🇨🇮 **Côte d’Ivoire** (LLB Côte d’Ivoire - Abidjan)
- 🇨🇩 **RD Congo** (LLB RDC - Kinshasa & Lubumbashi)
- 🇹🇬 **Togo** (LLB Togo - Lomé)
- 🇨🇲 **Cameroun** (LLB Cameroun - Yaoundé & Douala)
- 🇧🇫 **Burkina Faso** (LLB Burkina - Ouagadougou)
- 🇸🇳 **Sénégal** (LLB Sénégal - Dakar)
- 🇬🇦 **Gabon** (LLB Gabon - Libreville)
- 🇨🇫 **Centrafrique** (LLB RCA - Bangui)
- 🇬🇳 **Guinée** (LLB Guinée - Conakry)
- 🇲🇱 **Mali** (LLB Mali - Bamako)
- 🇳🇪 **Niger** (LLB Niger - Niamey)
- 🇹🇩 **Tchad** (LLB Tchad - N'Djamena)
- 🇨🇬 **Congo-Brazzaville** (LLB Congo - Brazzaville)

### Le Problème à Résoudre
Pendant des décennies, "Le RDV" a été distribué sous forme de **livre papier de 365 pages** vendu chaque année dans les églises, écoles, universités et librairies chrétiennes.  
Cependant, aujourd'hui :
1. **Les jeunes africains (15-30 ans)** sont hyper-connectés sur smartphones (WhatsApp, TikTok, Instagram). Le livre papier s'égare, coûte cher à imprimer et à acheminer dans les villes secondaires.
2. **La jeunesse vit des défis modernes intenses** (études, insertion professionnelle, tentations, santé mentale, doute, intégrité) et a besoin d'interaction, de soutien communautaire et d'écoute pastorale rapide.
3. **Le besoin d'une réponse numérique moderne** : d'où la création de **"RDV The App"**, le passage du livret papier à une plateforme digitale complète.

### Le Concept Quotidien : Un Rendez-Vous en 4 Temps
Le cœur battant du RDV, c'est un rituel quotidien de 5 à 10 minutes que chaque jeune fait chaque matin ou chaque soir :

```
┌────────────────────────────────────────────────────────────────────────┐
│                        LA MÉTHODE RDV (4 ÉTAPES)                      │
├──────────────┬──────────────┬──────────────────────────┬───────────────┤
│ 1. PRIE      │ 2. LIS       │ 3. MÉDITE                │ 4. PRIE & AGIS│
│ Préparer son │ Lire le texte│ Comprendre le sens       │ Mise en       │
│ cœur, silence│ biblique du  │ avec un commentaire      │ pratique,     │
│ et prière    │ jour (S21,   │ concret ancré dans les   │ décision,     │
│ d'ouverture. │ BFC, etc.)   │ réalités d'Afrique.      │ prière finale.│
└──────────────┴──────────────┴──────────────────────────┴───────────────┘
```

---

## 2. 📱 LES 2 FACETTES DE L'ÉCOSYSTÈME RDV

Le projet global se compose de deux grandes parties complémentaires :

### A. L'Application Mobile (Destinée aux Jeunes Utilisateurs)
*Non comprise dans ce repository web, mais modélisée et prévisualisée ici.*  
- Téléchargée sur iOS / Android.
- Méditation quotidienne offline/online avec suivi de série (*streak* / flamme de fidélité).
- Choix de la traduction biblique (Segond 21, Français Courant, etc.).
- Espace de partage de témoignages modérés.
- Bouton *"Besoin de prière / SOS Pastoral"* qui alerte discrètement la Ligue de son pays.

### B. La Plateforme Web & Studio Éditorial (Ce Repository !)
*C'est précisément l'application Next.js contenue dans ce dossier `rdv-the-app`.*  
Elle sert d'**atelier de production et de centre de commandement** pour :
1. **Les Rédacteurs & Pasteurs** : Écrire, relire, corriger et valider les **365 méditations de l'année** avec calendrier annuel et prévisualisation mobile en direct sur un faux iPhone.
2. **Les Secrétaires Généraux & Délégués des 14 Ligues Nationales** : Accéder à leur tableau de bord pays via un simple code PIN national à 4 chiffres (ex. `2250` pour Abidjan, `2290` pour Cotonou), modérer les contributions de leurs jeunes et recevoir les requêtes de prières confidentielles pour y répondre directement par WhatsApp ou appel téléphonique.
3. **L'Équipe Centrale Panafricaine** : Superviser les statistiques de lecture, la médiathèque (images/vidéos), les versions bibliques et les paramètres régionaux.

---

## 3. 🔨 CE QUI A DÉJÀ ÉTÉ FAIT

Le projet a fait l'objet d'une **refonte visuelle et ergonomique intégrale** pour hisser l'interface au niveau des plus hauts standards d'élégance mondiale, inspirée directement des **Human Interface Guidelines (HIG) d'Apple** :

### 🎨 La Charte Graphique "Apple HIG" Déployée
- **Arrière-plan signature** : Blanc feutré / papier chaud `#FBFBFD` (`--paper`).
- **Typographie SF Pro / Inter** : Hiérarchie stricte, lisibilité sous-pixel (`antialiased`), typographie tabulaire pour les chiffres.
- **Contraste & Niveaux d'encre** :
  - Encre primaire : `#0B1630` (`--ink`)
  - Encre secondaire : `#4A5672` (`--ink-2`)
  - Encre tertiaire : `#8690A8` (`--ink-3`)
  - Filets ultra-fins : `rgba(11, 22, 48, 0.08)` (`--hairline`)
- **Couleurs d'accentuation** :
  - Bleu Apple (`#0071E3` / `#3C76F1`) pour les boutons et actions primaires.
  - Or / Ambre (`#C76A00`) pour les flammes de fidélité et statuts de relecture.
  - Vert émeraude (`#059669`) pour les validations et publications.
- **Glassmorphism épuré** : Barres d'en-tête flottantes avec `backdrop-blur-xl bg-white/75`.
- **Mockup iPhone 16 en pur CSS** : Intégré nativement dans `app/globals.css` avec Dynamic Island et bordures d'écran fidèles.

---

### 📄 Bilan Détaillé par Page (Toutes validées et fonctionnelles)

#### 1. Landing Page (`/` — `app/page.tsx`)
- **Hero Apple épuré** : Titre percutant, badges flottants, simulateur iPhone interactif démontrant les 4 étapes de méditation en direct.
- **Section Méthode des 4 Étapes** : Cartes illustrées (Prie, Lis, Médite, Prie & Agis) avec micro-interactions.
- **Bento Grid des fonctionnalités** : Présentation du Studio de rédaction 365j, du réseau des 14 pays et de la sécurité pastorale.
- **Bandeau Panafricain** : Sélecteur direct des 14 pays partenaires avec drapeaux nationaux et redirection contextuelle.

#### 2. Page de Connexion (`/connexion` — `app/connexion/page.tsx`)
- **Carte flottante façon Apple ID** avec contrôle segmenté fluide à 2 volets :
  1. *Espace Rédacteur / Admin* : Email + Mot de passe.
  2. *Délégué Ligue Pays* : Sélection du pays avec drapeau + saisie du Code PIN national à 4 chiffres.
- **Bouton de démo en 1 clic** pour tester immédiatement l'interface sans friction de frappe.

#### 3. Tableau de Bord & Calendrier 365j (`/dashboard` — `app/dashboard/page.tsx`)
- **Barre de progression annuelle multi-segments** : Visualisation en un coup d'œil des 365 méditations de l'année (publiées, en relecture, brouillons, manquantes).
- **Sélecteur horizontal des 12 mois** avec pastilles d'état d'avancement.
- **Double affichage commutable** : Vue Grille de cartes détaillées vs Vue Calendrier mensuel épuré.
- **Détecteur de continuité** : Alerte automatique si des jours consécutifs manquent à l'appel.

#### 4. Studio de Rédaction Éditorial (`/editeur` — `app/editeur/page.tsx`)
- **Barre d'outils supérieure style macOS** (`components/editor-top-band.tsx`) avec indicateur d'autosave et métadonnées.
- **Mode Studio Split iPhone** : Permet au rédacteur de scinder son écran pour visualiser en direct le rendu de son texte dans un iPhone 16 virtuel à mesure qu'il tape.
- **Formulaire guidé en 4 colonnes** (`components/step-column.tsx`) correspondant rigoureusement aux 4 étapes RDV.
- **Modale de simulation de notification push** (`components/push-notification-modal.tsx`) reproduisant l'écran de verrouillage iOS.

#### 5. Galerie Médias (`/medias` — `app/medias/page.tsx`)
- **Inspirée d'Apple Photos et macOS Media Browser**.
- Jauge d'utilisation du stockage cloud, filtres de ratio d'image (16:9, 1:1, tous), tags thématiques.
- **Aperçu QuickLook plein écran** avec fiche technique de l'image et bouton d'insertion directe dans une méditation.

#### 6. Espace Communauté & Soin Pastoral (`/communaute` — `app/communaute/page.tsx`)
- **Carrousel horizontal des 14 pays partenaires** avec indicateur des jeunes actifs du jour.
- **Mur des témoignages publics modérés** avec compteurs d'intercession collective ("Prier avec lui").
- **Boîte de réception pastorale ultra-sécurisée** pour les requêtes confidentielles des jeunes (doutes, détresses, appels à l'aide), avec bouton de transmission directe vers le compte WhatsApp officiel de la Ligue du pays concerné.

#### 7. Simulateur Mobile Interactif 1:1 (`/application` — `app/application/page.tsx`)
- **Reproduction 1:1 des captures réelles de l'application mobile** dans un châssis iPhone 16 interactif :
  1. *Écran Aujourd'hui* : Avatar de Sarah, basculeur Jour/Nuit, badges 14 850 jeunes & flamme 8 jours, carte Hero "Choix radical" (Jean 15.1-8), bouton de lancement 4 étapes et tracker de semaine Lun-Dim.
  2. *Écran Bibliothèque* : Recherche, filtres (Toutes, Non lues, Audio, Favoris), sélecteur de mois (< Août Septembre Octobre >), carte Série "Les héros de la foi", liste des méditations avec durées audio et statuts.
  3. *Écran Mon Journal* : Compteurs de réflexions et défis, bouton note vocale 🎙️, notes de méditations avec citations, carnet de prières (en cours / exaucées) et flashback 1 an.
  4. *Écran Progression* : Anneau de constance 82%, badges débloqués (7 jours, Lecteur Jean).
  5. *Écran Communauté* : Carte Togo avec redirection WhatsApp officiel, sélecteur horizontal des 14 pays, mur d'encouragement avec likes de prières ("Je prie avec toi") et témoignages vidéos.
  6. *Feuille Profil Modale iOS* : S'ouvre au clic sur l'avatar de Sarah, avec toggles de rappels (06:30, 14:00, communauté), préférences de langue et version biblique, et contact ligue.
  7. *Bouton comparateur en en-tête* : Permet de basculer en 1 clic entre le code React interactif et les captures d'écran originales sauvegardées dans `/screenshots/`.

---

## 4. 📍 OÙ ON EN EST AUJOURD'HUI

### Synthèse de l'Avancement Global :

| Module / Page | Chemin Fichier | État Actuel | Action Recommandée pour Claude |
| :--- | :--- | :---: | :--- |
| **Landing Page** | `app/page.tsx` | 🟢 **100% Apple HIG** | Terminé, stable, responsive. |
| **Authentification** | `app/connexion/page.tsx` | 🟢 **100% Apple HIG** | Terminé, gère admin et PIN pays. |
| **Dashboard 365j** | `app/dashboard/page.tsx` | 🟢 **100% Apple HIG** | Terminé, vue grille + calendrier. |
| **Studio Éditeur** | `app/editeur/page.tsx` | 🟢 **100% Apple HIG** | Terminé, Split iPhone fonctionnel. |
| **Médiathèque** | `app/medias/page.tsx` | 🟢 **100% Apple HIG** | Terminé, QuickLook modal actif. |
| **Communauté** | `app/communaute/page.tsx` | 🟢 **100% Apple HIG** | Terminé, filtrage 14 pays + WhatsApp. |
| **Aperçu Mobile 1:1** | `app/application/page.tsx` | 🟢 **100% Cliquable** | 5 écrans reproduits fidèlement d'après captures. |
| **Portail Ligue Pays** | `app/ligue/page.tsx` | 🟡 **Fonctionnel (v1)** | À harmoniser avec pavé PIN Apple iOS. |
| **Statistiques** | `app/statistiques/page.tsx` | 🟡 **Fonctionnel (v1)** | À moderniser en style Apple Health / Fitness. |
| **Gestion Bibles** | `app/bibles/page.tsx` | 🟡 **Fonctionnel (v1)** | À harmoniser avec la charte épurée. |
| **Paramètres** | `app/parametres/page.tsx` | 🟡 **Fonctionnel (v1)** | À structurer sous forme d'onglets façon macOS Settings. |
| **Backend / BDD** | `lib/*.ts` (Mocks) | 🟡 **Mock Data TypeScript** | Transition future vers base de données réelle. |

---

## 5. ⚙️ STACK TECHNIQUE, ARCHITECTURE & RÈGLES IMPÉRATIVES

### Dépendances et Versions
- **Next.js 16.3.3** (App Router avec Turbopack).
- **React 19** & React DOM 19.
- **TypeScript 5.7.3** (compilation stricte sans erreurs).
- **Tailwind CSS v4** (`@tailwindcss/postcss`).
- **Composants d'accessibilité** : `@base-ui/react`.
- **Icônes** : `lucide-react`.

### ⚠️ PIÈGES & RÈGLES TECHNIQUES CAPITALES :

1. **Règle Git Obligatoire (`AGENTS.md`)** :
   Après chaque tâche accomplie ou fichier modifié, il faut toujours compiler avec `npx tsc --noEmit`, puis faire :
   ```bash
   git add <fichiers>
   git commit -m "feat/fix(...): message clair"
   git push origin main
   ```
   Ne laisse **jamais** de code en attente ou non poussé sur le dépôt distant.

2. **Next.js 16 et balise `<Image />`** :
   L'attribut `priority` est déprécié dans Next.js 16 ! Remplacer par `preload={true}` si nécessaire ou omettre pour laisser Next.js optimiser.

3. **Charte Apple HIG Intransigeante** :
   - Fond de page blanc papier `#FBFBFD`.
   - Pas de noirs 100% agressifs (`#000000`) : utiliser `#0B1630` pour le texte.
   - Bordures ultra-fines : `border-[var(--hairline)]` ou `border-slate-200/60`.
   - Coins généreux : `rounded-2xl` ou `rounded-3xl`.
   - Utilitaire de fusion obligatoire : `cn(...)` depuis `@/lib/utils`.

4. **Fichiers de données centraux** :
   - `lib/national-communities.ts` : Définition des 14 ligues nationales, drapeaux, numéros WhatsApp officiels, codes PIN, requêtes pastorales de démonstration.
   - `lib/meditation.ts` : Structure d'une méditation quotidienne (titre, versets, 4 étapes rédigées, auteur, relecteur, statuts).

---

## 6. 🚀 FEUILLE DE ROUTE & CHECKLIST POUR CLAUDE

Quand Claude prend la suite du développement, voici l'ordre de priorité recommandé :

### Priorité 1 : Moderniser la page `/ligue` (Portail National des Ligues)
- **Objectif** : Offrir aux délégués des 14 pays une expérience déverrouillage façon iPadOS/iOS.
- **Piste UI** : Remplacer l'input PIN classique par un pavé numérique tactile à 4 bulles haptiques, suivi d'un dashboard territorial dédié aux requêtes de prières de leur jeunesse avec fiches imprimables pour les réunions de prière.

### Priorité 2 : Moderniser la page `/statistiques` (Analytics de Lecture)
- **Objectif** : Remplacer les tableaux bruts par une interface inspirée d'Apple Health / Apple Fitness.
- **Piste UI** : Anneaux d'objectifs annuels (taux d'achèvement 365j), cartes Bento avec typographie tabulaire, graphiques épurés de rétention par tranche d'âge et pays.

### Priorité 3 : Moderniser `/bibles` et `/parametres`
- Harmoniser le comparateur de bibles et le centre de préférences sous la même esthétique premium.

### Priorité 4 : Préparation de la couche Backend
- Remplacer les mocks de `lib/national-communities.ts` et `lib/meditation.ts` par une base de données PostgreSQL (ex. via Supabase ou Prisma) si le projet passe en phase de production connectée.

---

*Document de transmission rédigé avec rigueur pour assurer une continuité parfaite du projet RDV The App.*
