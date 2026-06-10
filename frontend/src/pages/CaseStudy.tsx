import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { caseStudies, projects } from '../data/profile'
import NotFound from './NotFound'
import styles from './Page.module.css'

export default function CaseStudy() {
  const { slug } = useParams()
  const study = caseStudies.find((c) => c.slug === slug)
  const project = projects.find((p) => p.slug === slug)

  if (!study || !project) return <NotFound />

  return (
    <article className={styles.page}>
      <Link to="/#projects" className={styles.back}>
        <ArrowLeft size={16} /> Back to projects
      </Link>
      <p className={styles.tag}>case study</p>
      <h1 className={styles.title}>{project.title}</h1>
      <p className={styles.lead}>{study.summary}</p>
      {/* Full case-study layout (facts sidebar + sections) lands in Phase 3. */}
    </article>
  )
}
