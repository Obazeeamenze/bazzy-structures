interface IconProps {
  name: 'design' | 'quality' | 'engineering' | 'clients'
}

function Icon({ name }: IconProps) {
  const common = {
    className: 'h-10 w-10 text-brand',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    viewBox: '0 0 24 24',
  }

  switch (name) {
    case 'design':
      return (
        <svg {...common}>
          <path d="M3 21l3-1 12-12-2-2L4 18l-1 3z" />
          <path d="M14 6l4 4" />
        </svg>
      )
    case 'quality':
      return (
        <svg {...common}>
          <rect x="3" y="8" width="18" height="12" rx="1" />
          <path d="M9 8V5h6v3M3 13h18" />
        </svg>
      )
    case 'engineering':
      return (
        <svg {...common}>
          <path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.4 2.4-2.3-.7-.7-2.3z" />
        </svg>
      )
    case 'clients':
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
          <circle cx="17" cy="9" r="2.5" />
          <path d="M16 14.2c2.9.3 5 2.6 5 5.8" />
        </svg>
      )
  }
}

export default Icon