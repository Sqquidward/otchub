interface EmptyIllustrationProps {
  variant: 'search' | 'bookmark'
}

export function EmptyIllustration({ variant }: EmptyIllustrationProps) {
  if (variant === 'bookmark') {
    return (
      <svg width="120" height="120" viewBox="0 0 120 120" fill="none" aria-hidden>
        <defs>
          <linearGradient id="emptyGradBookmark" x1="0" y1="0" x2="120" y2="120">
            <stop offset="0%" stopColor="var(--brand-cyan)" />
            <stop offset="100%" stopColor="var(--brand-purple)" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="48" stroke="url(#emptyGradBookmark)" strokeWidth="1.5" opacity="0.25" />
        <path
          d="M42 34h36a4 4 0 014 4v52l-22-14-22 14V38a4 4 0 014-4z"
          stroke="url(#emptyGradBookmark)"
          strokeWidth="2.5"
          strokeLinejoin="round"
          fill="color-mix(in srgb, var(--brand-cyan) 8%, transparent)"
        />
      </svg>
    )
  }

  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" aria-hidden>
      <defs>
        <linearGradient id="emptyGradSearch" x1="0" y1="0" x2="120" y2="120">
          <stop offset="0%" stopColor="var(--brand-cyan)" />
          <stop offset="100%" stopColor="var(--brand-purple)" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="48" stroke="url(#emptyGradSearch)" strokeWidth="1.5" opacity="0.25" />
      <circle cx="54" cy="54" r="18" stroke="url(#emptyGradSearch)" strokeWidth="2.5" />
      <path d="M68 68l16 16" stroke="url(#emptyGradSearch)" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M38 78c6-10 16-16 28-16"
        stroke="var(--brand-purple)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  )
}
