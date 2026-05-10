import { Send, ShieldCheck, Clock3, Database } from 'lucide-react'

export const problems = [
  {
    title: 'Emails peu consultés',
    desc: "Taux d'ouverture inférieur à 20% en B2B. L'information n'atteint pas les destinataires à temps.",
  },
  {
    title: 'Réseaux sociaux saturés',
    desc: 'La portée organique diminue. Vos messages sont noyés dans le flux publicitaire.',
  },
  {
    title: 'Appels téléphoniques coûteux',
    desc: 'Mobilisent toute une équipe pour une diffusion lente, inégale et non traçable.',
  },
  {
    title: 'Aucune automatisation',
    desc: "Rappels, relances et confirmations restent manuels \u2014 chronophages et sources d'erreurs.",
  },
]

export const features = [
  {
    title: 'Campagnes SMS ciblées',
    desc: 'Segmentez vos contacts et envoyez le bon message à chaque profil client.',
    Icon: Send,
  },
  {
    title: 'Sender Name personnalisé',
    desc: 'Affichez le nom de votre marque directement dans la boîte SMS du client.',
    Icon: ShieldCheck,
  },
  {
    title: 'Automatisations intelligentes',
    desc: 'Programmez confirmations, rappels, relances et notifications transactionnelles.',
    Icon: Clock3,
  },
  {
    title: 'Statistiques mesurables',
    desc: 'Suivez les volumes, performances et retours pour améliorer chaque campagne.',
    Icon: Database,
  },
]

export const steps = [
  {
    title: 'Importez vos contacts',
    desc: 'Ajoutez vos clients depuis un fichier ou constituez vos listes par segment.',
  },
  {
    title: 'Créez votre message',
    desc: 'Rédigez un SMS clair, court et adapté à votre audience.',
  },
  {
    title: 'Envoyez ou programmez',
    desc: "Diffusez instantanément ou planifiez l'envoi au moment idéal.",
  },
]

export const plans = [
  {
    name: 'Starter',
    audience: 'Petites entreprises et commerces',
    price: '90 000',
    currency: 'Ar',
    sub: 'activation unique · 1 mois offert',
    items: [
      'Sender Name personnalisé',
      '500 SMS offerts',
      'Accès à la plateforme',
      'Envoi en masse',
    ],
  },
  {
    name: 'Business',
    audience: 'PME, écoles, centres médicaux',
    price: '350 000',
    currency: 'Ar',
    sub: 'par mois',
    popular: true,
    items: [
      'Sender Name inclus',
      '5 000 SMS par mois',
      'Gestion des contacts',
      'Statistiques de campagnes',
      'Campagnes programmées',
    ],
  },
  {
    name: 'Enterprise',
    audience: 'Banques, assurances, grandes institutions',
    price: 'Sur devis',
    currency: '',
    sub: 'selon volume et besoins',
    items: [
      'Volume SMS adapté',
      'Intégration API complète',
      'Support prioritaire dédié',
      'Gestion avancée des contacts',
      'Sender Name personnalisé',
    ],
  },
]
