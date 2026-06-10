import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import styles from './Page.module.css'

export default function TopSecret() {
  return (
    <article className={styles.page}>
      <Link to="/" className={styles.back}>
        <ArrowLeft size={16} /> Back home
      </Link>
      <p className={styles.tag}>access granted</p>
      <h1 className={styles.title}>Top secret</h1>
      <p className={styles.lead}>
        You found it. The inline resume, download, and direct contact details land in Phase 3.
      </p>
    </article>
  )
}
