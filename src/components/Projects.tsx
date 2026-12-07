import Image from 'next/image'
import { ExternalLink, Github, FileText } from 'lucide-react'

interface Project {
  enabled?: boolean
  title: string
  hook: string
  approach: string
  diagramLabel: string
  tags: string[]
  imageSrc?: string
  imageAlt?: string
  links?: {
    paper?: string
    github?: string
    demo?: string
  }
}

const projects: Project[] = [
  {
    title: 'Outlining Related Work from My Paper Notes',
    hook: 'Can a small local model sort the papers in my notes by approach, so a related-work outline falls out of a query, without an LLM?',
    approach:
      'My Obsidian vault holds 86 paper notes on event cameras, linked to 39 concept notes. Each note section is embedded with a 33M-parameter sentence encoder; a query retrieves papers by embedding, BM25, and shared concepts, and Ward clustering on their method embeddings splits them into approach groups named by the concepts each group shares, all in a localhost web app. Against how a published paper\u2019s related work groups 27 of the same papers, text embeddings alone score 0.32 ARI and adding the note links drops it to 0.15. A denoising autoencoder over the links did no better: it found 45% of held-out links in its top 3 suggestions, against 56% for per-concept logistic regression.',
    diagramLabel: 'Query, Retrieve, Group',
    tags: ['Python', 'Sentence Transformers', 'Clustering', 'Information Retrieval'],
    imageSrc: '/paper_notes_grouping.png',
    imageAlt: 'Left: paper notes linked to concept notes, a query retrieving papers, and the papers split into three approach groups. Right: bar charts showing text embeddings group papers better than text plus links or an autoencoder, and logistic regression recovers hidden links best',
  },
  {
    title: 'Grading and Generating Climbing-Board Problems',
    hook: 'Can a model grade a Kilter Board climb from its holds alone, and set new climbs at a requested grade?',
    approach:
      'Each of about 72,000 community-graded climbs becomes a graph: holds are nodes, and holds within reach share an edge carrying the move. A message-passing graph network grades 82% of unseen climbs within one V-grade (80% for gradient boosting, 45% for an angle-only baseline), with most of its edge at V8 and above. A 2.1M-parameter GPT then sets new climbs hold by hold; 68% land within one grade of the request, against 26% when the request is ignored.',
    diagramLabel: 'Grading and Generating Climbs',
    tags: ['PyTorch', 'Graph Neural Networks', 'Transformers', 'Generative Models'],
    imageSrc: '/kilter_climbs.png',
    imageAlt: 'Left: a climb on the board drawn as a graph of holds, fed to a graph network that predicts V8. Right: a request for V3 at 25 degrees, fed to a GPT that sets a new climb on the board',
    links: {
      github: 'https://github.com/SuiseiNakagawa/kilter-climb-generator',
    },
  },
  {
    title: 'Surfacing Noteworthy Student Contributions in Seminar Recordings',
    hook: 'Can the most substantive contributions in a seminar be found from conversational structure alone, without labeled data?',
    approach:
      'Discussion turns are recovered from the classroom platform\u2019s speaker log and transcribed on-device with Whisper. A sentence encoder separates procedural talk from substance, which is scored on relevance to the prompt, instructor uptake, and novelty, then rank-aggregated into a per-student ranking with the reasons shown. No model is trained on student data, and recordings never leave the machine.',
    diagramLabel: 'Turn-level Pipeline',
    tags: ['Python', 'Whisper ASR', 'Sentence Transformers', 'Unsupervised Ranking'],
    imageSrc: '/forum_contributions.png',
    imageAlt: 'Schematic: student turns on a class timeline shaded by noteworthiness, with breakouts excluded, and one turn split into bookkeeping and substance',
    links: {
      github: 'https://github.com/SuiseiNakagawa/forum-contribution-checker',
    },
  },
  {
    title: 'Temporal Style Classification in Japanese Ceramics',
    hook: 'Can pretrained vision models tell Japanese ceramic periods apart from a small, imbalanced museum collection?',
    approach:
      'Using 1,915 ceramic objects from the Metropolitan Museum API spanning about 12,000 years, I compared ResNet50, EfficientNet-B0, and ViT-B/16 on a five-period classification task with class-weighted loss. Pretrained ImageNet features reached 73\u201376% validation accuracy, and fine-tuning the full network did not improve on them at this data scale.',
    diagramLabel: 'Ceramic Period Classification',
    tags: ['Computer Vision', 'Transfer Learning', 'Art Analysis', 'Imbalanced Data'],
    imageSrc: '/pottery_img.png',
    imageAlt: 'Japanese ceramic period classification samples',
    links: {
      github: 'https://github.com/SuiseiNakagawa/japanese-pottery-classification',
    },
  },
  {
    title: 'ABIDE Classifier',
    hook: 'For autism vs. control classification from resting-state fMRI, do graph representations beat plain connectivity matrices, and does the parcellation matter?',
    approach:
      'Two matched pipelines over the same ABIDE connectivity signal (n=1,035): vectorized functional-connectivity matrices and top-k PyTorch Geometric graphs, each on two parcellations (CC200 and AAL), tested on held-out sites. Matrix models beat graph models in both parcellations, and CC200 beat AAL throughout; the best test ROC-AUC was 0.80 (logistic regression on CC200).',
    diagramLabel: 'Model Comparison (ROC-AUC)',
    tags: ['fMRI', 'PyTorch Geometric', 'Graph ML', 'ASD Classification'],
    imageSrc: '/abide.png',
    imageAlt: 'Graph representation sample from ABIDE Graph Classifier',
    links: {
      github: 'https://github.com/SuiseiNakagawa/abide-classifier',
    },
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-16 px-6 md:px-10 border-t border-[#E0DDD6]">
      <div className="max-w-container mx-auto">

        {/* Section heading */}
        <div className="mb-10 reveal">
          <p className="t-meta text-accent mb-2">Personal Projects</p>
          <h2 className="t-section-heading section-heading-accent">Personal Projects</h2>
          <p className="t-small-body mt-4 max-w-[640px]">Things I built on my own time, for fun.</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 reveal-group">
          {projects.filter((project) => project.enabled !== false).map((project, i) => (
            <article key={i} className="project-card">

              {/* Diagram placeholder */}
              {project.imageSrc ? (
                <div className="w-full h-44 relative overflow-hidden rounded-t-[inherit] border-b border-[#E0DDD6] bg-[#F7F4EF]">
                  <Image
                    src={project.imageSrc}
                    alt={project.imageAlt ?? `${project.diagramLabel} for ${project.title}`}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </div>
              ) : (
                <div
                  className="w-full h-44 placeholder-img"
                  role="img"
                  aria-label={`${project.diagramLabel} for ${project.title}`}
                >
                  <span>{project.diagramLabel}</span>
                </div>
              )}

              {/* Card body */}
              <div className="flex flex-col gap-3 p-6 flex-1">

                {/* Title */}
                <h3 className="t-card-title">{project.title}</h3>

                {/* Hook — italicized research question */}
                <p className="font-serif text-[0.9rem] italic text-accent-light font-semibold leading-snug">
                  {project.hook}
                </p>

                {/* Approach */}
                <p className="t-small-body">{project.approach}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-auto pt-3">
                  {project.tags.map((tag, ti) => (
                    <span key={ti} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                {project.links && (
                  <div className="flex items-center gap-5 pt-3 mt-1 border-t border-[#E0DDD6]">
                    {project.links.paper && (
                      <a
                        href={project.links.paper}
                        className="icon-link-sm"
                        aria-label={`Paper for ${project.title}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <FileText size={12} strokeWidth={2} />
                        <span>Paper</span>
                      </a>
                    )}
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        className="icon-link-sm"
                        aria-label={`GitHub for ${project.title}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Github size={12} strokeWidth={2} />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        className="icon-link-sm"
                        aria-label={`Demo for ${project.title}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <ExternalLink size={12} strokeWidth={2} />
                        <span>Demo</span>
                      </a>
                    )}
                  </div>
                )}

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
