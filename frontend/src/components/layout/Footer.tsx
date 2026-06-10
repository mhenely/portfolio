import { Link } from 'react-router-dom'
import { Lock, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../icons/BrandIcons'
import { profile } from '../../data/profile'
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.copy}>
          © {year} {profile.name}
        </span>

        <div className={styles.social}>
          {profile.github && (
            <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer">
              <GithubIcon size={18} />
            </a>
          )}
          {profile.linkedin && (
            <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <LinkedinIcon size={18} />
            </a>
          )}
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={18} />
          </a>
        </div>

        {/* The subtle breadcrumb to /top-secret — for the curious. */}
        <Link to="/top-secret" className={styles.classified} aria-label="Classified">
          <Lock size={13} />
          <span>classified</span>
        </Link>
      </div>
    </footer>
  )
}
