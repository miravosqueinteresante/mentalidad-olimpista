interface IconProps {
  size?: number
  class?: string
}

function base(size: number, cls?: string) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': 1.8,
    'stroke-linecap': 'round' as const,
    'stroke-linejoin': 'round' as const,
    'aria-hidden': true,
    class: cls,
    focusable: 'false' as const,
  }
}

export function IconShare({ size = 20, class: cls }: IconProps) {
  return (
    <svg {...base(size, cls)}>
      <circle cx="18" cy="5" r="2.6" />
      <circle cx="6" cy="12" r="2.6" />
      <circle cx="18" cy="19" r="2.6" />
      <path d="M8.3 10.7l7.4-4.3M8.3 13.3l7.4 4.3" />
    </svg>
  )
}

export function IconBulb({ size = 18, class: cls }: IconProps) {
  return (
    <svg {...base(size, cls)}>
      <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.5.4.8 1 .9 1.7l.1.5h5.2l.1-.5c.1-.7.4-1.3.9-1.7A6 6 0 0 0 12 3z" />
    </svg>
  )
}

export function IconBook({ size = 20, class: cls }: IconProps) {
  return (
    <svg {...base(size, cls)}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21z" />
      <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20M8 7h8M8 11h5" />
    </svg>
  )
}

export function IconChart({ size = 20, class: cls }: IconProps) {
  return (
    <svg {...base(size, cls)}>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </svg>
  )
}

export function IconClose({ size = 20, class: cls }: IconProps) {
  return (
    <svg {...base(size, cls)}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

export function IconArrowLeft({ size = 18, class: cls }: IconProps) {
  return (
    <svg {...base(size, cls)}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  )
}

export function IconExternal({ size = 14, class: cls }: IconProps) {
  return (
    <svg {...base(size, cls)}>
      <path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
    </svg>
  )
}

export function IconDownload({ size = 18, class: cls }: IconProps) {
  return (
    <svg {...base(size, cls)}>
      <path d="M12 3v12M7 10l5 5 5-5M4 20h16" />
    </svg>
  )
}

export function IconTrophy({ size = 22, class: cls }: IconProps) {
  return (
    <svg {...base(size, cls)}>
      <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 5H4.5v1.5A3.5 3.5 0 0 0 8 10M16 5h3.5v1.5A3.5 3.5 0 0 1 16 10M12 13v4M8 20h8M9.5 17h5l.5 3H9z" />
    </svg>
  )
}

export function IconBackspace({ size = 20, class: cls }: IconProps) {
  return (
    <svg {...base(size, cls)}>
      <path d="M21 6H9l-6 6 6 6h12a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1zM12 9.5l5 5M17 9.5l-5 5" />
    </svg>
  )
}

export function IconSun({ size = 18, class: cls }: IconProps) {
  return (
    <svg {...base(size, cls)}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

export function IconCheck({ size = 16, class: cls }: IconProps) {
  return (
    <svg {...base(size, cls)}>
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  )
}

export function IconUser({ size = 16, class: cls }: IconProps) {
  return (
    <svg {...base(size, cls)}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  )
}
