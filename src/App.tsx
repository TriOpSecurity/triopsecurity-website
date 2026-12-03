import { HashRouter, Navigate, Routes, Route } from 'react-router-dom'
import { PageLayout } from '@/components/layout/PageLayout'
import { ScrollManager } from '@/components/layout/ScrollManager'
import { Home } from '@/pages/Home'
import { ProductsSolutions } from '@/pages/ProductsSolutions'
import { Services } from '@/pages/Services'
import { AboutUs } from '@/pages/AboutUs'
import { Pricing } from '@/pages/Pricing'
import { Careers } from '@/pages/Careers'
import { PrivacyPolicy } from '@/pages/PrivacyPolicy'
import { TermsOfUse } from '@/pages/TermsOfUse'
import { AcceptableUsePolicy } from '@/pages/AcceptableUsePolicy'
import { NotFound } from '@/pages/NotFound'

/**
 * HashRouter is used so that refreshing or deep-linking a nested route works
 * reliably on GitHub Pages static hosting without server rewrites.
 */
export default function App() {
  return (
    <HashRouter>
      <ScrollManager />
      <PageLayout>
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
      </PageLayout>
    </HashRouter>
  )
}
