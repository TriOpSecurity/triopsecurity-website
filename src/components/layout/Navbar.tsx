import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { mainNav } from '@/data/navigation'
import { Logo } from '@/components/ui/Logo'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/cn'
import { mailto } from '@/data/company'

const scopeHref = mailto('general', 'Security testing enquiry')

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname])

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'relative px-1 py-2 text-sm font-medium transition-colors',
      isActive ? 'text-accent-soft' : 'text-slate-300 hover:text-white',
    )

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-line bg-ink-950/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      {/* Skip link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        Skip to content
      </a>

      <nav
        className="container-page flex h-[72px] items-center justify-between gap-6"
        aria-label="Primary"
      >
        <Logo introTarget />

        <div className="hidden items-center gap-7 lg:flex">
          {mainNav.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === '/'}>
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    className={cn(
                      'absolute -bottom-0.5 left-0 h-0.5 rounded-full bg-accent transition-all duration-300',
                      isActive ? 'w-full opacity-100' : 'w-0 opacity-0',
                    )}
                    aria-hidden="true"
                  />
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:block">
          {scopeHref ? (
            <Button href={scopeHref} size="sm">
              Scope a test
            </Button>
          ) : (
            <Button to="/contact" size="sm">
              Contact us
            </Button>
          )}
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-slate-200 hover:bg-ink-700 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          'lg:hidden',
          open ? 'block' : 'hidden',
        )}
      >
        <div className="container-page space-y-1 border-t border-line bg-ink-950/95 pb-6 pt-3 backdrop-blur-md">
          {mainNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'block rounded-lg px-3 py-3 text-base font-medium transition-colors',
                  isActive
                    ? 'bg-accent/10 text-accent-soft'
                    : 'text-slate-200 hover:bg-ink-700',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-3">
            {scopeHref ? (
              <Button href={scopeHref} className="w-full" size="lg">
                Scope a test
              </Button>
            ) : (
              <Button to="/contact" className="w-full" size="lg">
                Contact us
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
