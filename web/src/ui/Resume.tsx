import { motion } from 'framer-motion'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/RYUKxAYU',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ayush-yadav-78ayu97/',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    href: 'https://leetcode.com/u/sqthegod18/',
  },
  {
    id: 'kaggle',
    label: 'Kaggle',
    href: 'https://kaggle.com/ayushsq',
  },
]

interface ResumeGroup {
  heading?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}

interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}

const RESUME: Record<'en', { title: string; entries: ResumeEntry[] }> = {
  en: {
    title: 'Résumé',
    entries: [
      {
        period: 'Jul 2022 – Jul 2026',
        place: 'Chandigarh University · Punjab',
        role: 'B.E. in Computer Science and Engineering',
        points: [
          'Coursework: Machine Learning, Neural Networks, Data Structures, Computer Graphics, Blockchain',
          'Published peer-reviewed IEEE conference paper on NLP for Indian languages',
        ],
      },
      {
        period: 'Feb 2025 – Apr 2025',
        place: 'Freelance · Remote',
        role: 'ML & Blockchain Developer',
        points: [
          'Integrated regression models with Solana smart contracts using Rust',
          'Used TensorFlow to forecast outcomes via blockchain',
        ],
      },
      {
        period: 'Jun 2025',
        place: 'Cognifyz Technologies · Remote',
        role: 'ML & Data Science Intern',
        points: [
          'Applied machine learning in production across exploratory data analysis, model building, and deployment',
          'Built and maintained ML/data pipelines processing 100,000+ real-world records with Python and pandas',
          'Documented experiments thoroughly and delivered actionable insights',
        ],
      },
      {
        period: 'Mar 2026 – Aug 2026',
        place: 'Trackora Solutions Pvt. Ltd.',
        role: 'Backend Engineer',
        points: [
          'Owned backend development of a proprietary fleet management system from scratch in Go (API gateways & background workers)',
          'Built Apache Kafka pipelines streaming data from an Azure sandbox into containerized services and PostgreSQL',
          'Created Grafana dashboards for real-time pipeline visibility and wrote dedicated API test cases for every function',
        ],
      },
      {
        period: '2025 – 2026',
        place: 'Research, Competitions & Profiles',
        role: 'AI & Backend Engineer · Gurgaon, Haryana',
        groups: [
          {
            heading: 'Ayush Yadav',
            sub: 'Immediate joiner · Open to Bangalore',
            link: 'https://drive.google.com/file/d/1gfiKJ1xA6Fcarl2DjFpCOh3UEcToOv-B/view?usp=drive_link',
            items: [
              'Top 2% global ranking — ICPC Challenge 2026 series hosted by Huawei',
              'Top 10% standing across Kaggle, LeetCode, and Codeforces',
              '10+ ML & AI projects · Contact: ayush7897988812@gmail.com',
            ],
            links: SOCIAL_LINKS,
          },
        ],
      },
    ],
  },
}

// 履历条目依次对应 glb 里的聚焦锚点（相机停靠点），顺序须与 entries 一致。
// 名单是唯一真源，见 data/focusPoints.ts（Scene.tsx 也从那里取）。
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading = group.link ? (
    <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
      {group.heading}
    </a>
  ) : (
    <span>{group.heading}</span>
  )

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
