import {
  Button,
  CaseStudyCard,
  Footer,
  Nav,
  Section,
  Tag,
} from 'dl-design-system'

const demoImage =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="260"><rect width="480" height="260" fill="#302B2B"/><circle cx="360" cy="80" r="140" fill="#A63D1F"/></svg>'
  )

const caseStudies = [
  {
    index: '01',
    title: 'Omniva · Logistics platform',
    summary:
      'Example text: redesigning parcel flows so operators and customers share one clear path.',
    tags: ['Product', 'Research'],
    image: demoImage,
  },
  {
    index: '02',
    title: 'VMware · Cloud console',
    summary:
      'Example text: simplifying dense infrastructure UI without hiding the power users need.',
    tags: ['Enterprise', 'Systems'],
    image: demoImage,
  },
  {
    index: '03',
    title: 'Documaster · Records',
    summary:
      'Example text: making archival tools feel approachable for teams who live in the details.',
    tags: ['B2B', 'Strategy'],
    image: demoImage,
  },
  {
    index: '04',
    title: 'DL_ · Design system',
    summary:
      'Example text: locking brand and rules first so agents and humans build the same way.',
    tags: ['Design system', 'AI'],
    image: demoImage,
  },
]

export default function App() {
  return (
    <div className="page">
      <Nav activeLink="Work" showStatus cvHref="#" />

      <main className="page-main">
        <Section aria-labelledby="hero-heading">
          <div className="col-span-full hero-stack">
            <div className="meta-row">
              <Tag>Case study</Tag>
              <Tag>Design system</Tag>
              <Tag>2026</Tag>
            </div>

            <div className="hero-claim">
              <p className="text-hero-fira text-text hero-intro">
                Build once. Stay on brand.
              </p>
              <h1 id="hero-heading" className="text-hero-bold text-accent hero-punchline">
                One prompt. One system.
              </h1>
            </div>

            <p className="text-body-lg text-text hero-copy">
              Example text: this landing page is composed from the DL_ React library —
              navigation, section layout, tags, buttons, case study cards, and footer —
              to show how a simple marketing surface can stay consistent across mobile,
              tablet, and desktop.
            </p>

            <div className="meta-row">
              <Button href="#work">View work</Button>
              <Button variant="outline" href="#about">
                Learn more
              </Button>
            </div>
          </div>
        </Section>

        <Section id="about" aria-labelledby="about-heading">
          <div className="col-span-full section-intro">
            <p className="text-section-label text-text uppercase">About this page</p>
            <h2 id="about-heading" className="text-h2 text-text">
              A short example of system-led composition
            </h2>
            <p className="text-body text-text">
              Example text: the goal is not a full case study narrative. It is a clean
              first viewport and a few large cards that prove the shipped components work
              together. Copy here is placeholder only.
            </p>
          </div>
        </Section>

        <Section id="work" aria-labelledby="work-heading">
          <div className="col-span-full section-intro">
            <p className="text-section-label text-text uppercase">Selected work</p>
            <h2 id="work-heading" className="text-h2 text-text">
              Large case study cards
            </h2>
            <p className="text-body text-text">
              Example text: each card links as a single surface. Hover restores image color
              and the terracotta edge from the design system.
            </p>
          </div>

          <div className="col-span-full card-grid">
            {caseStudies.map((study) => (
              <CaseStudyCard
                key={study.index}
                index={study.index}
                title={study.title}
                summary={study.summary}
                tags={study.tags}
                image={study.image}
                href={`#${study.index}`}
              />
            ))}
          </div>
        </Section>

        <Section id="contact" aria-labelledby="cta-heading">
          <div className="col-span-full section-intro">
            <h2 id="cta-heading" className="text-h2 text-text">
              Ready to look closer?
            </h2>
            <p className="text-body text-text">
              Example text: use the design system components as building blocks. Keep
              brand rules, layout tokens, and metadata in mind before inventing new UI.
            </p>
            <div className="meta-row">
              <Button href="#contact">Get in touch</Button>
            </div>
          </div>
        </Section>
      </main>

      <Footer year={2026} />
    </div>
  )
}
