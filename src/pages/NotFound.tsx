import { Home, ArrowLeft } from 'lucide-react'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { Button } from '@/components/ui/Button'
import { mainNav } from '@/data/navigation'
import { Link } from 'react-router-dom'

export function NotFound() {
  useDocumentMeta({
    title: 'Page Not Found',
    description: 'The page you are looking for could not be found.',
  })

  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-faint opacity-20 [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
        aria-hidden="true"
      />
      <div className="container-page relative flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="font-mono text-6xl font-bold text-accent-soft sm:text-7xl">404</p>
        <h1 className="mt-4 text-2xl font-bold sm:text-3xl">Page not found</h1>
        <p className="mt-3 max-w-md text-base text-slate-400">
          The page you're looking for doesn't exist or may have moved. Let's get you back on
          track.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button to="/" size="lg">
            <Home className="h-4 w-4" /> Back to home
          </Button>
          <Button to="/products" variant="secondary" size="lg">
            <ArrowLeft className="h-4 w-4" /> Explore products
          </Button>
        </div>

        <nav aria-label="Site pages" className="mt-10">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            {mainNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="link-muted">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
