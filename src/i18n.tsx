import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import * as en from './data/content'
import * as fr from './data/content.fr'

export type Lang = 'en' | 'fr'

const ui = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      ai: 'Ask AI',
      skills: 'Skills',
      background: 'Background',
      contact: 'Contact',
    },
    resume: 'Resume',
    toggleMenu: 'Toggle menu',
    switchTo: 'Passer en français',
    hero: { work: 'View projects', resume: 'Download resume', email: 'Email', based: 'Based in' },
    avatarAlt: 'developer',
    avatarChip: 'AI Engineer',
    about: {
      eyebrow: 'About',
      title: 'Turning models into products',
      statement: ['I build AI systems', 'that hold up in production:', 'grounded, measured, and shipped end to end.'],
      facts: [
        { k: 'Degree', v: 'Computer Engineering, AI & Data Science (EPI, 2026)' },
        { k: 'Focus', v: 'LLMs, RAG, AI agents, ML pipelines' },
        { k: 'Stack', v: 'Python, SQL, FastAPI, Docker, Next.js' },
      ],
      focus: [
        {
          title: 'Grounded LLMs & RAG',
          body: 'Retrieval-augmented assistants with hallucination guards, tool-calling, and semantic search.',
        },
        {
          title: 'Deep Learning',
          body: 'NLP, speech (ASR/TTS), and computer vision - fine-tuning and shipping real models.',
        },
        {
          title: 'Full-Stack Delivery',
          body: 'Containerized apps with Python backends, React frontends, and clean APIs.',
        },
      ],
    },
    experience: {
      eyebrow: 'Experience',
      title: "Where I've worked",
      description: 'Applied AI roles building and shipping real systems.',
      roles: 'roles',
    },
    projects: {
      eyebrow: 'Projects',
      title: 'Selected work',
      description: "A few systems I've designed and built end-to-end.",
      inProgress: 'In progress',
      privateTitle: 'Source code is in a private repository',
      privateRepo: 'Private repo',
      watchDemo: 'Watch demo',
      liveDemo: 'Live demo',
      more: 'More on GitHub:',
      demoVideo: 'demo video',
      flagship: 'Flagship project',
      problem: 'Problem',
      approach: 'How it is built',
      stack: 'Stack',
      code: 'Code',
      hotelFacts: [
        { v: '32+', k: 'tools' },
        { v: '10', k: 'live SOAP endpoints' },
        { v: 'Any', k: 'language' },
      ],
    },
    chat: {
      eyebrow: 'AI Assistant',
      title: 'Chat with my AI',
      description:
        'A retrieval-grounded assistant that answers from my CV - the same pattern behind my Hotel Mind project, running live on this page.',
      features: [
        'Grounded in my portfolio content - no external data.',
        "Won't invent facts; says so when it doesn't know.",
        'Powered by an LLM, with an offline retrieval fallback.',
      ],
      suggestions: [
        'What did Khaled do at CTT?',
        'Explain the Hotel Mind project',
        'What are his strongest skills?',
        'Which certifications does he have?',
      ],
      greeting:
        "Hi! I'm Khaled's AI assistant, grounded in his CV. Ask me about his experience, projects, or skills - I'll only answer from what's on his portfolio.",
      name: "Khaled's AI",
      status: 'grounded in my CV',
      tryAsking: 'Try asking',
      placeholder: 'Ask about my experience, projects, skills…',
      inputLabel: 'Ask the AI assistant',
      send: 'Send message',
      disclaimer: "AI responses are grounded in Khaled's CV and may be imperfect.",
      offline: 'offline retrieval mode',
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Tools I work with',
      description: 'From model training to containerized deployment, grouped by domain.',
    },
    background: {
      eyebrow: 'Background',
      title: 'Education & credentials',
      education: 'Education',
      certifications: 'Certifications',
      languages: 'Languages',
    },
    contact: {
      eyebrow: 'Contact',
      title: "Let's build something intelligent together.",
      github: 'GitHub',
      copy: 'Copy email',
      copied: 'Copied',
      body: 'Open to AI / ML engineering roles, internships, and freelance work. The fastest way to reach me is email or LinkedIn.',
      resumeEn: 'Resume (EN)',
      resumeFr: 'CV (FR)',
    },
    footer: { built: 'Built with React, TypeScript & Tailwind.', top: 'Back to top' },
  },
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À propos',
      experience: 'Expérience',
      projects: 'Projets',
      ai: "Demander à l'IA",
      skills: 'Compétences',
      background: 'Parcours',
      contact: 'Contact',
    },
    resume: 'CV',
    toggleMenu: 'Ouvrir le menu',
    switchTo: 'Switch to English',
    hero: { work: 'Voir les projets', resume: 'Télécharger le CV', email: 'E-mail', based: 'Basé à' },
    avatarAlt: 'développeur',
    avatarChip: 'Ingénieur IA',
    about: {
      eyebrow: 'À propos',
      title: 'Transformer des modèles en produits',
      statement: ['Je construis des systèmes IA', 'qui tiennent en production :', 'fiables, mesurés et livrés de bout en bout.'],
      facts: [
        { k: 'Diplôme', v: 'Ingénieur informatique, IA & Data Science (EPI, 2026)' },
        { k: 'Spécialités', v: 'LLM, RAG, agents IA, pipelines ML' },
        { k: 'Stack', v: 'Python, SQL, FastAPI, Docker, Next.js' },
      ],
      focus: [
        {
          title: 'LLM fiables & RAG',
          body: "Assistants augmentés par la recherche, avec garde-fous contre les hallucinations, appels d'outils et recherche sémantique.",
        },
        {
          title: 'Deep Learning',
          body: 'NLP, voix (reconnaissance et synthèse vocale) et vision par ordinateur : fine-tuning et mise en production de vrais modèles.',
        },
        {
          title: 'Livraison full-stack',
          body: 'Applications conteneurisées avec backends Python, frontends React et API propres.',
        },
      ],
    },
    experience: {
      eyebrow: 'Expérience',
      title: "Où j'ai travaillé",
      description: "Des postes en IA appliquée, à construire et livrer de vrais systèmes.",
      roles: 'postes',
    },
    projects: {
      eyebrow: 'Projets',
      title: 'Projets choisis',
      description: "Quelques systèmes que j'ai conçus et construits de bout en bout.",
      inProgress: 'En cours',
      privateTitle: 'Le code source est dans un dépôt privé',
      privateRepo: 'Dépôt privé',
      watchDemo: 'Voir la démo',
      liveDemo: 'Démo en ligne',
      more: 'Plus sur GitHub :',
      demoVideo: 'vidéo de démonstration',
      flagship: 'Projet phare',
      problem: 'Problème',
      approach: 'Comment il est construit',
      stack: 'Stack',
      code: 'Code',
      hotelFacts: [
        { v: '32+', k: 'outils' },
        { v: '10', k: 'services SOAP réels' },
        { v: 'Toutes', k: 'les langues' },
      ],
    },
    chat: {
      eyebrow: 'Assistant IA',
      title: 'Discutez avec mon IA',
      description:
        "Un assistant ancré dans mon CV, qui répond uniquement à partir de son contenu : le même principe que mon projet Hotel Mind, en direct sur cette page.",
      features: [
        'Basé uniquement sur le contenu de mon portfolio, sans données externes.',
        "N'invente rien ; le dit quand il ne sait pas.",
        'Propulsé par un LLM, avec une recherche hors ligne en secours.',
      ],
      suggestions: [
        "Qu'a fait Khaled chez CTT ?",
        'Explique le projet Hotel Mind',
        'Quelles sont ses meilleures compétences ?',
        'Quelles certifications a-t-il ?',
      ],
      greeting:
        "Bonjour ! Je suis l'assistant IA de Khaled, basé sur son CV. Posez-moi vos questions sur son expérience, ses projets ou ses compétences : je réponds uniquement à partir de son portfolio.",
      name: 'IA de Khaled',
      status: 'basée sur mon CV',
      tryAsking: 'Exemples de questions',
      placeholder: 'Posez une question sur mon expérience, mes projets…',
      inputLabel: "Poser une question à l'assistant IA",
      send: 'Envoyer le message',
      disclaimer: "Les réponses de l'IA sont basées sur le CV de Khaled et peuvent être imparfaites.",
      offline: 'mode recherche hors ligne',
    },
    skills: {
      eyebrow: 'Compétences',
      title: "Les outils que j'utilise",
      description: "De l'entraînement des modèles au déploiement conteneurisé, par domaine.",
    },
    background: {
      eyebrow: 'Parcours',
      title: 'Formation & certifications',
      education: 'Formation',
      certifications: 'Certifications',
      languages: 'Langues',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Construisons ensemble quelque chose d’intelligent.',
      github: 'GitHub',
      copy: "Copier l'e-mail",
      copied: 'Copié',
      body: "Ouvert aux postes d'ingénieur IA / ML, aux stages et aux missions freelance. Le plus rapide pour me joindre : l'e-mail ou LinkedIn.",
      resumeEn: 'Resume (EN)',
      resumeFr: 'CV (FR)',
    },
    footer: { built: 'Réalisé avec React, TypeScript et Tailwind.', top: 'Retour en haut' },
  },
}

const content = { en, fr }

type Ctx = { lang: Lang; setLang: (l: Lang) => void }
const LangContext = createContext<Ctx>({ lang: 'en', setLang: () => {} })

function initialLang(): Lang {
  if (typeof window === 'undefined') return 'en'
  const param = new URLSearchParams(window.location.search).get('lang')
  if (param === 'fr' || param === 'en') return param
  const saved = window.localStorage.getItem('lang')
  if (saved === 'fr' || saved === 'en') return saved
  return window.navigator.language?.toLowerCase().startsWith('fr') ? 'fr' : 'en'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    window.localStorage.setItem('lang', lang)
    document.title = lang === 'fr' ? 'Khaled Lakhdher - Ingénieur IA' : 'Khaled Lakhdher - AI Engineer'
  }, [lang])

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}

/** Current language, its UI strings (`t`) and its portfolio content (`c`). */
export function useLang() {
  const { lang, setLang } = useContext(LangContext)
  return { lang, setLang, t: ui[lang], c: content[lang] }
}
