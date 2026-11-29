interface Publication {
  title: string
  authors: string[]
  selfName: string
  venue: string
  year?: number
  badge?: string
  link?: string
}

const publications: Publication[] = [
  {
    title: 'Event-based object detection in scenes with heterogeneous motion',
    authors: ['Suisei Nakagawa', 'Ken Sakurada', 'Masaki Onishi', 'Ryuhei Hamaguchi'],
    selfName: 'Suisei Nakagawa',
    venue: 'Under review',
  },
]

export default function Publications() {
  return (
    <section id="publications" className="py-16 px-6 md:px-10 border-t border-[#E0DDD6]">
      <div className="max-w-container mx-auto">

        {/* Section heading */}
        <div className="mb-10 reveal">
          <p className="t-meta text-accent mb-2">Publications</p>
          <h2 className="t-section-heading section-heading-accent">Publications</h2>
        </div>

        <ol className="flex flex-col gap-0" aria-label="Publications list">
          {publications.map((pub, i) => (
            <li
              key={i}
              className="reveal flex flex-col sm:flex-row gap-5 md:gap-7 py-8 border-b border-[#E0DDD6] last:border-0"
            >
              {/* Left column: number + figure */}
              <div className="flex flex-row sm:flex-col items-start gap-4 sm:gap-3 flex-shrink-0 sm:w-[48px]">
                <span className="pub-number">{String(i + 1).padStart(2, '0')}</span>
              </div>

              {/* Right column: content */}
              <div className="flex flex-col gap-2 flex-1 min-w-0">
                {/* Title */}
                {pub.link ? (
                  <a
                    href={pub.link}
                    className="font-serif text-[1.075rem] font-semibold text-ink leading-snug hover:text-accent transition-colors duration-150"
                  >
                    {pub.title}
                  </a>
                ) : (
                  <p className="font-serif text-[1.075rem] font-semibold text-ink leading-snug">
                    {pub.title}
                  </p>
                )}

                {/* Authors */}
                <p className="t-label leading-relaxed">
                  {pub.authors.map((author, ai) => (
                    <span key={ai}>
                      {ai > 0 && <span className="mx-0.5 text-[#C8C3BA]">,</span>}{' '}
                      {author === pub.selfName ? (
                        <strong className="font-semibold text-[#2A2A2A]">{author}</strong>
                      ) : (
                        author
                      )}
                    </span>
                  ))}
                </p>

                {/* Venue + badge */}
                <div className="flex items-center gap-2.5 mt-0.5">
                  <span
                    className="font-sans text-[0.8rem] font-semibold text-accent"
                    aria-label={pub.year ? `${pub.venue} ${pub.year}` : pub.venue}
                  >
                    {pub.venue}{pub.year ? ` ${pub.year}` : ''}
                  </span>
                  {pub.badge && (
                    <span className="tech-tag" aria-label={pub.badge}>
                      {pub.badge}
                    </span>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>

      </div>
    </section>
  )
}
