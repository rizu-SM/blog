import WorkShowcase from '@/components/WorkShowcase'
import ScrollReveal from '@/components/ScrollReveal'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Work' })

// Replace each [PLACEHOLDER] entry with real work as it's published.
// category should be one of: 'Security Research' | 'CTF Authoring' | 'Security Tools' | 'Open Source'
const workItems = [
  {
    name: 'comming',
    category: 'comming',
    type: 'comminge',
    year: '2026',
    summary: '',
    focus: '',
    outcome: '',
    stack: [],
    notes: [],
  },
  {
    name: 'comming',
    category: 'comming',
    type: 'comminge',
    year: '2026',
    summary: '',
    focus: '',
    outcome: '',
    stack: [],
    notes: [],
  },
  {
    name: 'PyWAF',
    category: 'Security Tools',
    type: 'Open source tool',
    year: '2026',
    summary:
      'Replace with a real description of PyWAF — what it does, how it detects/blocks malicious requests, and why you built it.',
    focus: 'Web Application Firewall',
    outcome: 'Replace with the outcome — GitHub stars, adoption, features shipped.',
    stack: ['Python'],
    notes: [
      'Replace with a key implementation detail.',
      'Replace with a second key detail.',
      'Replace with a third key detail.',
    ],
  },
  {
    name: 'comming',
    category: 'comming',
    type: 'comminge',
    year: '2026',
    summary: '',
    focus: '',
    outcome: '',
    stack: [],
    notes: [],
  },
]

const summaryBand = [
  { label: 'Vulnerability classes researched', value: '[X]+' },
  { label: 'CTF challenges authored', value: '[X]' },
  { label: 'Open source security tools', value: '[X]' },
]

export default function Work() {
  return (
    <div className="pb-10">
      <section className="border-t border-[var(--color-border)] pb-14 pt-8 sm:pt-10">
        <ScrollReveal>
          <div>
            <span className="eyebrow rounded-none bg-transparent px-0 py-0 text-[var(--color-accent-strong)]">
              Work
            </span>
            <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-none tracking-[-0.05em] text-[var(--color-fg)] sm:text-5xl lg:text-[3.55rem]">
              Research, CTF authoring, and security tools.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--color-muted)]">
              Everything I build and research outside of solving challenges: vulnerability research,
              CTF challenges I&apos;ve authored, and the security tools I write.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div className="mt-8 grid gap-3 rounded-[1.75rem] border border-[var(--color-border)] bg-[rgba(255,255,255,0.58)] p-4 backdrop-blur-sm sm:grid-cols-3 sm:p-5 dark:bg-[rgba(255,255,255,0.02)]">
            {summaryBand.map((item) => (
              <div key={item.label} className="rounded-[1.2rem] px-3 py-3 sm:px-4">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
                  {item.label}
                </p>
                <p className="mt-2 text-base font-semibold tracking-[-0.03em] text-[var(--color-fg)] sm:text-lg">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section id="work-items" className="mt-2">
        <div>
          <span className="eyebrow">Selected work</span>
          <h2 className="mt-4 font-serif text-4xl leading-none tracking-[-0.045em] text-[var(--color-fg)]">
            Research, challenges, and tools
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--color-muted)] sm:text-base">
            Click through to inspect the category, stack, summary, and notes for each piece of work.
          </p>
        </div>

        <div className="mt-8">
          <ScrollReveal delay={100}>
            <WorkShowcase items={workItems} />
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
