import { HashRouter, Navigate, Routes, Route } from 'react-router-dom'
import { PageLayout } from '@/components/layout/PageLayout'
import { ScrollManager } from '@/components/layout/ScrollManager'
import { lazy, Suspense } from 'react'
import { Home } from '@/pages/Home'

// Every page except Home loads as its own chunk the first time it is opened,
// keeping the first download small.
const ProductsSolutions = lazy(() => import('@/pages/ProductsSolutions').then((m) => ({ default: m.ProductsSolutions })))
const Services = lazy(() => import('@/pages/Services').then((m) => ({ default: m.Services })))
const AboutUs = lazy(() => import('@/pages/AboutUs').then((m) => ({ default: m.AboutUs })))
const Pricing = lazy(() => import('@/pages/Pricing').then((m) => ({ default: m.Pricing })))
const Careers = lazy(() => import('@/pages/Careers').then((m) => ({ default: m.Careers })))
const PrivacyPolicy = lazy(() => import('@/pages/PrivacyPolicy').then((m) => ({ default: m.PrivacyPolicy })))
const TermsOfUse = lazy(() => import('@/pages/TermsOfUse').then((m) => ({ default: m.TermsOfUse })))
const AcceptableUsePolicy = lazy(() =>
  import('@/pages/AcceptableUsePolicy').then((m) => ({ default: m.AcceptableUsePolicy })),
)
const NotFound = lazy(() => import('@/pages/NotFound').then((m) => ({ default: m.NotFound })))

/**
 * HashRouter is used so that refreshing or deep-linking a nested route works
 * reliably on GitHub Pages static hosting without server rewrites.
 */
export default function App() {
  return (
    <HashRouter>
      <ScrollManager />
      <PageLayout>
        {/* Holds the page height while a page chunk loads, so the footer doesn't jump up. */}
        <Suspense fallback={<div className="min-h-[100svh]" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductsSolutions />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/careers" element={<Careers />} />
          {/* Contact now lives at the end of the About page. */}
          <Route
            path="/contact"
            element={<Navigate to={{ pathname: '/about', hash: '#contact' }} replace />}
          />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfUse />} />
          <Route path="/acceptable-use" element={<AcceptableUsePolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </PageLayout>
    </HashRouter>
  )
}
