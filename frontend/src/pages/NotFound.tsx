import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import styles from './Page.module.css'

export default function NotFound() {
  return (
    <article className={styles.page}>
      <p className={styles.tag}>error 404</p>
      <h1 className={styles.title}>This page went off-grid</h1>
      <p className={styles.lead}>
        Nothing lives at this URL — but if you’re the poking-around type, you might enjoy{' '}
        <Link to="/top-secret" style={{ color: 'var(--accent)' }}>
          somewhere you’re not supposed to be
        </Link>
        .
      </p>
      <p style={{ marginTop: 32 }}>
        <Link to="/" className={styles.back}>
          <ArrowLeft size={16} /> Back home
        </Link>
      </p>
    </article>
  )
}
