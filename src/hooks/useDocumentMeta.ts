import { useEffect } from 'react'
import { company } from '@/data/company'

interface Meta {
  title: string
  description?: string
}

/** Sets a page-specific <title> and meta description. */
export function useDocumentMeta({ title, description }: Meta): void {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${company.name}` : company.name
    document.title = fullTitle

    if (description) {
      let tag = document.querySelector('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', 'description')
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', description)
    }
  }, [title, description])
}
