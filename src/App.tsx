// src/App.tsx
import { Suspense, lazy, useEffect } from 'react'
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  ScrollRestoration,
  useLocation,
  isRouteErrorResponse,
  useRouteError,
  Link,
} from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'

import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { cn } from './lib/utils'

// ─── LAZY PAGES ───────────────────────────────────────────────────────────────
// Code-split each page for faster initial load

const HomePage      = lazy(() => import('./pages/HomePage'))
const CatalogPage   = lazy(() => import('./pages/CatalogPage'))

// ─── PAGE TRANSITION ─────────────────────────────────────────────────────────

const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as number[] },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.2 },
  },
}

// ─── PAGE LOADER ─────────────────────────────────────────────────────────────

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]" aria-label="Carregando…" role="status">
      <div className="flex flex-col items-center gap-4">
        {/* Pulsing logo mark */}
        <motion.div
          className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gold-500 to-gold-300 flex items-center justify-center"
          animate={{ scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="#0A1628" stroke="#0A1628" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </motion.div>
        <div className="flex gap-1.5">
          {[0, 0.15, 0.3].map((delay, i) => (
            <motion.div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-gold-500/60"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1, delay, repeat: Infinity }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── 404 / ERROR BOUNDARY ────────────────────────────────────────────────────

function ErrorPage() {
  const error = useRouteError()
  const is404 = isRouteErrorResponse(error) && error.status === 404

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-md"
      >
        {/* Status code */}
        <div className="text-8xl font-extrabold font-mono text-navy-700 mb-2" aria-hidden="true">
          {is404 ? '404' : '500'}
        </div>

        <h1 className="text-2xl font-bold text-white mb-3">
          {is404 ? 'Página não encontrada' : 'Algo deu errado'}
        </h1>

        <p className="text-sm text-slate-400 leading-relaxed mb-8">
          {is404
            ? 'A página que você procura não existe ou foi movida.'
            : 'Ocorreu um erro inesperado. Tente recarregar a página.'}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className={cn(
              'px-6 py-3 rounded-xl',
              'bg-gradient-to-r from-gold-500 to-gold-300 text-navy-900',
              'font-bold text-sm shadow-gold',
              'transition-all hover:brightness-105'
            )}
          >
            Ir para o início
          </Link>
          <Link
            to="/catalogo"
            className={cn(
              'px-6 py-3 rounded-xl',
              'border border-navy-500 text-slate-300',
              'font-semibold text-sm',
              'hover:text-white hover:border-navy-400 hover:bg-navy-700/50',
              'transition-all duration-200'
            )}
          >
            Ver soluções
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

// ─── ROOT LAYOUT ─────────────────────────────────────────────────────────────

function RootLayout() {
  const location = useLocation()

  return (
    <div className="min-h-screen flex flex-col bg-navy-900 font-sans antialiased">
      {/* Scroll restoration on route change */}
      <ScrollRestoration
        getKey={(location) => {
          // Keep scroll position when using the back button
          return location.pathname
        }}
      />

      {/* Skip to main content — accessibility */}
      <a
        href="#main-content"
        className={cn(
          'sr-only focus:not-sr-only',
          'fixed top-4 left-4 z-[9999]',
          'px-4 py-2 rounded-lg',
          'bg-gold-500 text-navy-900 font-bold text-sm',
          'focus:outline-none focus:ring-2 focus:ring-gold-300'
        )}
      >
        Pular para o conteúdo
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <Suspense fallback={<PageLoader />}>
              <Outlet />
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  )
}

// ─── ROUTER ───────────────────────────────────────────────────────────────────

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: (
      <div className="min-h-screen flex flex-col bg-navy-900 font-sans antialiased">
        <Header />
        <main className="flex-1">
          <ErrorPage />
        </main>
        <Footer />
      </div>
    ),
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'catalogo',
        element: <CatalogPage />,
      },
      {
        path: 'solucao/:slug',
        // Reuse CatalogPage, which opens a modal for the solution
        // A dedicated SolutionDetailPage can be added later
        element: <CatalogPage />,
      },
      {
        path: 'treinamentos',
        // Can be a separate page — fallback to catalog filtered
        element: <CatalogPage />,
      },
      {
        path: 'sobre',
        element: (
          <Suspense fallback={<PageLoader />}>
            <div className="max-w-layout mx-auto px-4 sm:px-6 py-20 text-center">
              <h1 className="text-3xl font-bold text-white mb-4">Sobre a AutomatizeMe</h1>
              <p className="text-slate-400 mb-8">Página em construção.</p>
              <Link to="/" className="text-gold-400 hover:text-gold-300 underline">
                Voltar ao início
              </Link>
            </div>
          </Suspense>
        ),
      },
      {
        path: 'contato',
        element: (
          <Suspense fallback={<PageLoader />}>
            <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20">
              <h1 className="text-3xl font-bold text-white mb-8 text-center">Fale conosco</h1>
              {/* Lazy-import ContactForm */}
              <Suspense fallback={<PageLoader />}>
                {(() => {
                  const { ContactForm } = require('./components/contact/ContactForm')
                  return <ContactForm />
                })()}
              </Suspense>
            </div>
          </Suspense>
        ),
      },
      {
        path: 'diagnostico',
        element: (
          <Suspense fallback={<PageLoader />}>
            <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20">
              <h1 className="text-3xl font-bold text-white mb-8 text-center">Diagnóstico Gratuito</h1>
              <Suspense fallback={<PageLoader />}>
                {(() => {
                  const { ContactForm } = require('./components/contact/ContactForm')
                  return <ContactForm />
                })()}
              </Suspense>
            </div>
          </Suspense>
        ),
      },
      {
        // Catch-all 404
        path: '*',
        element: <ErrorPage />,
      },
    ],
  },
])

// ─── APP ROOT ─────────────────────────────────────────────────────────────────

export function App() {
  // Smooth hash-link scrolling
  useEffect(() => {
    const handleHashClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const anchor = target.closest('a[href^="#"]')
      if (!anchor) return

      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return

      const el = document.querySelector(hash)
      if (!el) return

      e.preventDefault()
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })

      // Update URL without jump
      window.history.pushState(null, '', hash)
    }

    document.addEventListener('click', handleHashClick)
    return () => document.removeEventListener('click', handleHashClick)
  }, [])

  return (
    <HelmetProvider>
      <RouterProvider router={router} />
    </HelmetProvider>
  )
}

export default App
