type ExperienceItem = {
  organization: string
  role: string
  dateRange: string
  bullets: string[]
}

const experiences: ExperienceItem[] = [
  {
    organization: 'National Institute of Advanced Industrial Science and Technology (AIST)',
    role: 'Research Intern',
    dateRange: 'June 2026 – Present',
    bullets: [
      'First author of a paper on event-camera object detection, currently under review, with Ken Sakurada (Kyoto University), Masaki Onishi, and Ryuhei Hamaguchi (AIST). This work is also my undergraduate thesis.',
      'Identified the problem through a literature review: event-based detectors struggle in scenes where objects move at very different speeds, especially in quiet scenes such as traffic stopped at a red light, where little motion means few events.',
      'Designed and formulated the method, implemented all of the code, and planned the experiments; the method helps most in these quiet scenes.',
      'Rebuilt an existing event-based detection codebase (HMNet) into a new experiment platform that the project now runs on.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-16 px-6 md:px-10 border-t border-[#E0DDD6]">
      <div className="max-w-container mx-auto">

        {/* Section heading */}
        <div className="mb-10 reveal">
          <p className="t-meta text-accent mb-2">Experience</p>
          <h2 className="t-section-heading section-heading-accent">Research Experience</h2>
        </div>

        {experiences.map((experience, index) => (
          <div key={`${experience.organization}-${experience.dateRange}`} className={index === 0 ? 'reveal mb-6' : 'reveal'}>
            <article className="entry-card p-6 md:p-7">
              {/* Details */}
              <div className="flex flex-col gap-2 flex-1">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                  <div>
                    <h3 className="font-serif text-[1.15rem] font-semibold text-ink leading-tight">
                      {experience.organization}
                    </h3>
                    <p className="t-small-body mt-0.5 text-accent-light font-medium">
                      {experience.role}
                    </p>
                  </div>
                  <span className="t-label whitespace-nowrap">
                    {experience.dateRange}
                  </span>
                </div>

                {/* Bullet points */}
                <ul className="mt-2 flex flex-col gap-2.5" role="list">
                  {experience.bullets.map((text, bulletIndex) => (
                    <li key={bulletIndex} className="flex items-start gap-3">
                      <span className="bullet-dot mt-[0.52em]" aria-hidden="true" />
                      <span className="t-small-body">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </article>
          </div>
        ))}

      </div>
    </section>
  )
}
