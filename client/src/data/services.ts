export interface Service {
  title: string
  text: string
  image: string
}

export const services: Service[] = [
  {
    title: 'Civil Engineering',
    text: 'Roads, drainage, foundations and site works planned and built to last.',
    image: '/images/services/civil.jpg',
  },
  {
    title: 'Architectural Design',
    text: 'Creative, practical building designs and drawings made around your vision.',
    image: '/images/services/arch-design.jpg',
  },
  {
    title: 'Building Construction',
    text: 'Residential and commercial buildings delivered with quality and care.',
    image: '/images/services/construction.jpg',
  },
  {
    title: 'Structural Engineering',
    text: 'Safe, strong structural designs for columns, beams, slabs and frames.',
    image: '/images/services/structural.jpg',
  },
  {
    title: 'Project Management',
    text: 'On-time, on-budget supervision from the first day to final handover.',
    image: '/images/services/management.jpg',
  },
  {
    title: 'Renovation and Remodeling',
    text: 'Fresh new looks and upgrades for homes, offices and shops.',
    image: '/images/services/renovation.jpg',
  },
]