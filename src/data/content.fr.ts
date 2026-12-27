// French version of the portfolio content. Links, media and tags come from the English
// file so they never drift; only the human-readable text is translated here.
import * as en from './content'
import type { Experience, Project, SkillGroup, Education } from './content'

export const profile = {
  ...en.profile,
  roles: ['Ingénieur Informatique', 'IA & Data Science', 'Développeur IA Full-Stack'],
  tagline:
    "Je conçois des IA conversationnelles fiables, des systèmes RAG et des produits de deep learning appliqué, du modèle jusqu'au déploiement full-stack.",
  summary:
    "Ingénieur IA et data, je transforme des modèles et des données en produits fiables. Je construis des systèmes LLM et RAG, des plateformes multi-agents et des pipelines ML de bout en bout, avec une approche guidée par les métriques : qualité des données, évaluation et déploiement propre. À l'aise sur toute la stack : Python, SQL, FastAPI et Docker.",
  location: 'Sousse, Tunisie',
  availability: "Disponible immédiatement · Ouvert aux postes d'ingénieur IA / LLM",
}

export const stats = [
  { value: '9', label: 'agents LangGraph en production' },
  { value: '168', label: 'tests qui protègent mon harnais Text-to-SQL' },
  { value: '1,8×', label: "surestimation cachée par un score LLM unique" },
  { value: '3', label: 'produits IA full-stack construits de bout en bout' },
]

const experienceText: Pick<Experience, 'role' | 'period' | 'location' | 'bullets'>[] = [
  {
    role: 'Ingénieur IA',
    period: 'Août 2026 - Novembre 2026',
    location: 'Hammamet, Tunisie',
    bullets: [
      "Poursuite à temps plein du projet Hotel Mind après le stage de fin d'études : nouvelles fonctionnalités et migration de la couche de données de la plateforme vers Nextcloud.",
    ],
  },
  {
    role: "Stagiaire Développeur en Intelligence Artificielle (Projet de Fin d'Études)",
    period: 'Février 2026 - Juillet 2026',
    location: 'Hammamet, Tunisie',
    bullets: [
      'Conception et développement de Hotel Mind, un assistant multilingue et multi-agents de recherche et de réservation hôtelière : 9 agents LangChain/LangGraph appellent plus de 32 outils sur 10 services SOAP réels (hôtels, chambres et tarifs en temps réel).',
      "Chaque réponse est ancrée dans les données des outils, pas dans la mémoire du modèle, via un parcours hybride (recherche IA, formulaire client, réservation SOAP en sandbox) sur une application full-stack FastAPI + Next.js avec traçage LangSmith.",
    ],
  },
  {
    role: 'Stagiaire Développeur en Intelligence Artificielle',
    period: 'Juillet 2025 - Septembre 2025',
    location: 'Hammamet, Tunisie',
    bullets: [
      "Fine-tuning d'un modèle NLP Hugging Face pour classer les avis clients en trois classes de sentiment : +25 % de précision par rapport au modèle de référence.",
      "Développement d'un backend Django pour gérer les données clients et automatiser l'export des résultats d'analyse vers Excel pour le reporting.",
      'Responsable du pipeline Python de bout en bout : prétraitement, entraînement et intégration.',
    ],
  },
]

export const experiences: Experience[] = en.experiences.map((e, i) => ({ ...e, ...experienceText[i] }))

const projectText: Record<string, Pick<Project, 'title' | 'blurb' | 'problem' | 'bullets'>> = {
  'Nexus AI': {
    title: "Nexus AI - Plateforme de gestion d'employés IA",
    blurb:
      'Une plateforme multi-tenant où des agents LLM sont gérés comme des employés : permissions limitées, mémoire vectorielle, orchestration et suivi des coûts par agent.',
    problem: "Des agents LLM autonomes ont besoin des mêmes garde-fous que des employés : permissions limitées, mémoire, supervision et budget.",
    bullets: [
      "Plateforme full-stack multi-tenant (FastAPI, PostgreSQL/pgvector, Redis, Next.js, TypeScript) où les agents LLM sont gérés comme des employés : permissions de type IAM appliquées au moment de l'exécution des outils, mémoire vectorielle hiérarchique avec rappel sémantique, et passerelle multi-fournisseurs (Anthropic / OpenRouter-Gemini) avec suivi des coûts par agent.",
      "Moteur d'orchestration multi-agents sur un bus de messages Redis Streams, avec supervision en temps réel par WebSocket et journal d'audit en ajout seul, pour une fraction de centime par exécution.",
    ],
  },
  Steam: {
    title: 'Steam Player Forecaster - Pipeline MLOps en production',
    blurb:
      'Un pipeline MLOps en production qui prévoit le nombre de joueurs Steam, avec registre de modèles versionné, ré-entraînement déclenché par la dérive et supervision en continu.',
    problem: "Un modèle de prévision se dégrade en silence dès que les données réelles s'éloignent de celles de l'entraînement.",
    bullets: [
      "Cycle de vie ML reproductible (scikit-learn, MLflow, FastAPI, Pandera, Docker) : entraînement avec découpage temporel, registre de modèles versionné avec promotion @champion, et API de prédiction adossée au registre avec validation des entrées par schéma.",
      'Supervision en production : détection de dérive (PSI) avec boucle automatique de ré-entraînement champion/challenger (GitHub Actions) et contrôle qualité en CI, plus un tableau de bord Streamlit et un collecteur planifié qui garde le système à jour.',
    ],
  },
  CodeReview: {
    title: 'CodeReview Evaluation - Revue de code par LLM, mesurée',
    blurb:
      "Un relecteur de code IA avec un harnais d'évaluation reproductible qui sépare la localisation du diagnostic, et montre qu'un score unique surestime la capacité réelle d'un LLM.",
    problem: "Un score unique de « détection de bugs » fait paraître les relecteurs de code LLM plus capables qu'ils ne le sont.",
    bullets: [
      "Pipeline de revue de code IA (API Claude, résultats JSON structurés) et harnais d'évaluation reproductible sur un jeu BugsInPy normalisé (501 vrais bugs Python avec leur correctif), qui note séparément la localisation et le diagnostic via un LLM-juge.",
      "Sur 49 vrais bugs, un score unique de « détection de bugs » surestime la capacité réelle d'environ 1,8× (78 % de localisation contre 43 % de diagnostic) ; comparaison de 3 niveaux de modèles (Opus / Sonnet / Haiku) sur les mêmes 24 bugs, et démo interactive Streamlit. Échantillons réduits : le résultat donne une tendance.",
    ],
  },
  'Hotel Mind': {
    title: 'Hotel Mind - Assistant de voyage multi-agents',
    blurb:
      "Un assistant multilingue et multi-agents de recherche et de réservation d'hôtels, entièrement ancré dans des données SOAP réelles : il n'invente jamais un prix, une chambre ou une réservation.",
    problem: "Un LLM qui répond de mémoire invente des prix, des chambres et des réservations : inacceptable pour une vraie réservation.",
    bullets: [
      "Orchestration de 9 agents LangChain/LangGraph spécialisés sur plus de 32 outils et 10 services SOAP réels (recherche d'hôtels, tarifs, chambres, capacité, réservations) : chaque réponse vient des outils, jamais de l'imagination du LLM, dans la langue de l'utilisateur.",
      'Parcours de réservation hybride : recherche pilotée par l\'IA et conversation contextuelle (pronoms, relances, changement de ville), puis formulaire pour les informations client et réservation SOAP en sandbox qui renvoie un vrai bon de réservation, sur une application full-stack FastAPI + Next.js avec traçage LangSmith.',
    ],
  },
  Voice: {
    title: 'Assistant vocal personnalisé',
    blurb:
      'Un assistant vocal personnalisé qui combine reconnaissance vocale, synthèse vocale et clonage de voix réaliste.',
    problem: "Les assistants vocaux standards ont une voix générique ; celui-ci répond avec une voix personnalisée et naturelle.",
    bullets: [
      'Fine-tuning de Whisper (reconnaissance vocale) et SpeechT5 (synthèse vocale) pour un pipeline vocal personnalisé.',
      'Clonage de voix réaliste avec CSM-1B pour des réponses naturelles.',
      "Temps de réponse réduit de 30 %, avec un meilleur engagement des utilisateurs.",
    ],
  },
  DecisionFlow: {
    title: 'DecisionFlow - Analyste métier IA',
    blurb:
      'Importez un tableur, obtenez un entrepôt de données : nettoyage, schéma en étoile, prévisions, et un analyste à qui poser vos questions.',
    problem: "Les équipes métier ont des tableurs, pas des entrepôts de données, et les analystes IA ont tendance à deviner quand les données ne permettent pas de répondre.",
    bullets: [
      "Plateforme analytique multi-tenant (FastAPI, PostgreSQL, DuckDB, Polars, Redis, Next.js, TypeScript) qui fait passer un CSV importé par un pipeline brut → nettoyé → étoile, avec l'isolation entre clients assurée par la sécurité au niveau des lignes de PostgreSQL plutôt que par l'application.",
      "Couche analytique : clés étrangères déduites par inclusion des valeurs, prévisions Holt-Winters, détection d'anomalies MAD et score de churn RFM, avec une couche narrative Gemini dont le SQL généré passe un bac à sable à trois niveaux, et qui refuse de répondre plutôt que de deviner quand les données ne le permettent pas.",
    ],
  },
  'Text-to-SQL': {
    title: 'Text-to-SQL avec garde-fous',
    blurb:
      "Un harnais de fiabilité et de sécurité pour le SQL généré par LLM : il mesure à quelle fréquence et comment le modèle se trompe, et la réponse ne peut jamais être un DROP TABLE.",
    problem: "Le SQL généré par un LLM peut renvoyer un chiffre faux sans erreur, ou une requête qui ne devrait jamais s'exécuter.",
    bullets: [
      "Schéma analytique volontairement piégeux avec 8 pièges réels de production (suppressions logiques, démultiplication par jointure, multi-devises, exercice fiscal…) ; 4 d'entre eux renvoient un chiffre faux sans erreur, avec l'écart mesuré sur les données.",
      "Sécurité en couches, pas dans le prompt : rôle de base de données en lecture seule, inspection de l'arbre syntaxique avec sqlglot (un seul SELECT, liste de tables autorisées, fonctions interdites), LIMIT injecté et plafond de coût EXPLAIN, plus un jeu d'évaluation de 150 paires et 168 tests qui passent.",
    ],
  },
}

export const projects: Project[] = en.projects.map((p) => {
  const key = Object.keys(projectText).find((k) => p.title.includes(k))
  if (!key) throw new Error(`content.fr: no translation for "${p.title}"`)
  return { ...p, ...projectText[key] }
})

export const moreProjects = [
  { ...en.moreProjects[0], blurb: "Plateforme IA de gestion pour cabinets d'expertise comptable" },
  { ...en.moreProjects[1], title: 'Prédiction de tarifs de fret', blurb: 'LightGBM avec validation temporelle sur 48k chargements' },
]

const skillLabels = [
  'IA & Machine Learning',
  'LLM & IA générative',
  'Développement backend',
  'Développement frontend',
  'Bases de données & recherche vectorielle',
  'DevOps & outils',
]

const skillFr: Record<string, string> = {
  'Deep Learning': 'Deep Learning',
  'AI Agents': 'Agents IA',
  'Multi-Agent Systems': 'Systèmes multi-agents',
  'LLM-as-a-Judge': 'LLM-juge',
  'SOAP & REST APIs': 'API SOAP & REST',
}

export const skills: SkillGroup[] = en.skills.map((g, i) => ({
  label: skillLabels[i],
  items: g.items.map((item) => skillFr[item] ?? item),
}))

const monthsFr: Record<string, string> = { Dec: 'déc.', Nov: 'nov.', Oct: 'oct.', Mar: 'mars' }
export const certifications = en.certifications.map((c) => ({
  ...c,
  date: c.date.replace(/^(\w+)/, (m) => monthsFr[m] ?? m),
}))

const educationText: Pick<Education, 'degree' | 'school' | 'location'>[] = [
  {
    degree: "Diplôme d'ingénieur en informatique - IA & Data Science",
    school: 'EPI - École Polytechnique Internationale Privée',
    location: 'Sousse, Tunisie',
  },
  {
    degree: 'Cycle préparatoire',
    school: 'EPI - École Polytechnique Internationale Privée',
    location: 'Sousse, Tunisie',
  },
]

export const education: Education[] = en.education.map((e, i) => ({ ...e, ...educationText[i] }))

export const languages = [
  { language: 'Français', level: 'DELF B2' },
  { language: 'Anglais', level: 'TOEIC 825/990' },
  { language: 'Arabe', level: 'Langue maternelle' },
]
