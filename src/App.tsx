import { useCallback, useEffect, useState, type ComponentType } from 'react'
import { AnimatePresence } from 'framer-motion'
import type { Tab } from './types'
import { AppShell } from './components/layout/AppShell'
import { BottomNav } from './components/layout/BottomNav'
import { OverlayHost } from './components/layout/OverlayHost'
import { isOnboarded, Onboarding } from './components/ui/Onboarding'
import { SplashScreen } from './components/ui/SplashScreen'
import { ToastProvider } from './components/ui/Toast'
import { NotificationsProvider } from './components/providers/NotificationsProvider'
import { OrdersProvider } from './components/providers/OrdersProvider'
import { OverlayProvider } from './components/providers/OverlayProvider'
import { SavedOrdersProvider } from './components/providers/SavedOrdersProvider'
import { ThemeProvider } from './components/providers/ThemeProvider'
import { OrderbookScreen } from './screens/OrderbookScreen'
import { DealsScreen } from './screens/DealsScreen'
import { CalculatorScreen } from './screens/CalculatorScreen'
import { ProfileScreen } from './screens/ProfileScreen'

const TAB_SCREENS: { tab: Tab; Component: ComponentType }[] = [
  { tab: 'orderbook', Component: OrderbookScreen },
  { tab: 'deals', Component: DealsScreen },
  { tab: 'calculator', Component: CalculatorScreen },
  { tab: 'profile', Component: ProfileScreen },
]

type AppPhase = 'splash' | 'onboarding' | 'app'

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('orderbook')
  const [visitedTabs, setVisitedTabs] = useState<Set<Tab>>(() => new Set(['orderbook']))
  const [phase, setPhase] = useState<AppPhase>('splash')

  useEffect(() => {
    setVisitedTabs((prev) => {
      if (prev.has(activeTab)) return prev
      return new Set([...prev, activeTab])
    })
  }, [activeTab])

  const handleSplashComplete = useCallback(() => {
    setPhase(isOnboarded() ? 'app' : 'onboarding')
  }, [])

  const handleOnboardingComplete = useCallback(() => {
    setPhase('app')
  }, [])

  return (
    <ToastProvider>
      <ThemeProvider>
        <OrdersProvider>
        <NotificationsProvider>
          <OverlayProvider>
            <SavedOrdersProvider>
              <AnimatePresence mode="wait">
                {phase === 'splash' && <SplashScreen key="splash" onComplete={handleSplashComplete} />}
                {phase === 'onboarding' && (
                  <Onboarding key="onboarding" onComplete={handleOnboardingComplete} />
                )}
              </AnimatePresence>

              {phase === 'app' && (
                <>
                  <AppShell>
                    {TAB_SCREENS.map(({ tab, Component }) =>
                      visitedTabs.has(tab) ? (
                        <div
                          key={tab}
                          className={activeTab === tab ? 'flex flex-1 flex-col' : 'hidden'}
                          aria-hidden={activeTab !== tab}
                        >
                          <Component />
                        </div>
                      ) : null,
                    )}
                  </AppShell>
                  <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
                  <OverlayHost />
                </>
              )}
            </SavedOrdersProvider>
          </OverlayProvider>
        </NotificationsProvider>
        </OrdersProvider>
      </ThemeProvider>
    </ToastProvider>
  )
}

export default App
