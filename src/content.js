import jenny from './assets/av-jenny.webp'
import tyrone from './assets/av-tyrone.webp'
import jorge from './assets/av-jorge.webp'
import maya from './assets/av-maya.webp'
import c1 from './assets/av-c1.webp'
import c2 from './assets/av-c2.webp'
import c3 from './assets/av-c3.webp'
import c4 from './assets/av-c4.webp'
import c5 from './assets/av-c5.webp'

export const nav = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export const hero = {
  title: ['We Help you to Grow Your', 'BUSINESS'],
  text: 'Staff, customers and revenue in one dashboard. Most teams finish the setup in an afternoon.',
}

export const audience = [
  { label: '20-25 year', value: 55, color: '#1f7ae0' },
  { label: '26-35 year', value: 20, color: '#e8ebf2' },
  { label: '36-45 year', value: 17, color: '#52bd95' },
  { label: '46-60 year', value: 8, color: '#ffd84d' },
]

export const customers = [c1, c2, c3, c4, c5]

export const employees = [
  { name: 'Jenny Jones', role: 'MD', compliance: 100, color: '#52bd95', photo: jenny },
  { name: 'Sara Wilson', role: 'Doctor', compliance: 82, color: '#52bd95', photo: tyrone },
  { name: 'Jorge Hawkins', role: 'GP', compliance: 41, color: '#ff4a4a', photo: jorge },
  { name: 'Marc Fischer', role: 'Nurse', compliance: 100, color: '#52bd95', photo: maya },
  { name: 'Ana Lopes', role: 'MD', compliance: 64, color: '#fec74e', photo: c1 },
]

export const integrations = ['Payroll', 'Calendar', 'Email', 'Spreadsheets', 'Team chat']

export const features = [
  {
    tag: 'Know your clients',
    title: 'Every client on one card',
    text: 'Contact details, last messages and open invoices sit on the same card. When an email bounces, the card tells you before the client does.',
  },
  {
    tag: 'Read your traffic',
    title: 'See which days sell',
    text: 'Visits, sign-ups and sales are grouped by day of the week, so you can plan staff and promotions around the busy days instead of guessing.',
  },
]

export const visitors = [
  { day: 'Mon', value: 14 },
  { day: 'Tue', value: 20 },
  { day: 'Wed', value: 16 },
  { day: 'Thu', value: 10 },
  { day: 'Fri', value: 24 },
  { day: 'Sat', value: 30 },
]

export const plans = [
  {
    name: 'Basic Package',
    monthly: 29,
    yearly: 23,
    was: 39,
    features: ['Up to 10 team members', 'Employee directory', 'Compliance tracking', 'Weekly email reports', 'CSV export', 'Email support'],
  },
  {
    name: 'Premium Package',
    monthly: 59,
    yearly: 47,
    was: 65,
    badge: 'Save 10% now',
    features: [
      'Unlimited team members',
      'Employee directory',
      'Compliance tracking',
      'Daily email reports',
      'CSV and Excel export',
      'Priority support',
    ],
    extra: ['Custom roles', 'Audit log', 'Single sign-on'],
  },
]

export const faq = [
  {
    q: 'How long does the setup take?',
    a: 'Import your staff list from a spreadsheet and you are done. Most teams are running in under three hours.',
  },
  { q: 'Can I try it before paying?', a: 'Yes. Every plan starts with a 14-day trial, and we do not ask for a card until it ends.' },
  {
    q: 'What happens to my data if I leave?',
    a: 'You can export everything as CSV at any time. We delete your account data 30 days after you cancel.',
  },
  {
    q: 'Do you offer discounts for small clinics?',
    a: 'Teams under five people get the Basic plan at half price. Write to us and we will switch it on.',
  },
]

export const footer = {
  email: 'hello@techiyon.example',
  columns: [
    {
      title: 'Product',
      links: [
        ['Features', '#features'],
        ['Pricing', '#pricing'],
        ['FAQ', '#faq'],
      ],
    },
    {
      title: 'Company',
      links: [
        ['Contact', 'mailto:hello@techiyon.example'],
        ['Book a demo', 'mailto:hello@techiyon.example'],
      ],
    },
  ],
  credit: 'Demo project · Design from Figma Community · Development by Hantz Michael Chery',
}
