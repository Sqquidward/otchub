import { useRef, type ReactNode } from 'react'
import { AmbientBackground } from './AmbientBackground'

interface AppShellProps {
  children: ReactNode
  header?: ReactNode
}

export function AppShell({ children, header }: AppShellProps) {
  const mainRef = useRef<HTMLElement>(null)

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-tg-bg">
      <AmbientBackground scrollRef={mainRef} />
      {header && (
        <header className="relative z-10 shrink-0 border-b border-border-subtle px-4 pb-3 pt-[max(12px,env(safe-area-inset-top))]">
          {header}
        </header>
      )}
      <main
        ref={mainRef}
        className="relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden overscroll-y-contain px-4 pb-28 pt-5"
      >
        {children}
      </main>
    </div>
  )
}
