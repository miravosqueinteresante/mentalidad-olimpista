import type { Quote } from '../content/types'
import { ROLE_LABEL } from '../content/types'
import { IconExternal } from './icons'

interface QuoteCardProps {
  quote: Quote
}

export function QuoteCard({ quote }: QuoteCardProps) {
  const meta = [
    ROLE_LABEL[quote.author.role],
    quote.author.era,
    quote.year ? String(quote.year) : null,
  ].filter(Boolean)

  return (
    <section class="quote" aria-labelledby="quote-heading" data-testid="quote-card">
      <div class="section-head">
        <span class="folio" aria-hidden="true">
          01
        </span>
        <h2 id="quote-heading" class="section-head__title">
          La frase del día
        </h2>
        <span class="section-head__rule" aria-hidden="true" />
      </div>

      <figure class="quote__figure">
        <span class="quote__mark" aria-hidden="true">
          “
        </span>
        <blockquote class="quote__text" data-testid="quote-text">
          {quote.text}
        </blockquote>
        <figcaption class="quote__meta">
          <span class="quote__author-line">
            <span class="quote__dash" aria-hidden="true" />
            <span class="quote__author">{quote.author.name}</span>
          </span>
          <span class="quote__role">{meta.join(' · ')}</span>
          <p class="quote__context">{quote.context}</p>
          <a
            class="quote__source"
            href={quote.source.url}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="quote-source"
          >
            Ver fuente · {quote.source.outlet}
            <IconExternal size={13} />
          </a>
        </figcaption>
      </figure>
    </section>
  )
}
