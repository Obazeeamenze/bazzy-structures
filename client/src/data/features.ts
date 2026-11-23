export interface Feature {
  title: string
  text: string
  icon: 'design' | 'quality' | 'engineering' | 'clients'
}

export const features: Feature[] = [
  {
    title: 'Creative Plan & Design',
    text: 'Smart architectural plans and designs made around your needs, your budget and your land.',
    icon: 'design',
  },
  {
    title: 'Quality Construction',
    text: 'Strong materials, skilled workers and strict supervision on every project we deliver.',
    icon: 'quality',
  },
  {
    title: 'Engineering Techniques',
    text: 'Modern civil and structural engineering methods that keep every building safe and lasting.',
    icon: 'engineering',
  },
  {
    title: 'Dedicated To Our Clients',
    text: 'Clear communication, honest pricing and reliable delivery from the first meeting to handover.',
    icon: 'clients',
  },
]