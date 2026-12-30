import { useState } from 'react'
import { Home, MessageCircle, FileText, BarChart3, CalendarCheck, ChevronDown } from 'lucide-react'
import styles from './Sidebar.module.css'

const NAV = [
  { id: 'home', label: 'Overview', icon: Home },
  { id: 'chat', label: 'Career chat', icon: MessageCircle },
  { id: 'resume', label: 'Resume studio', icon: FileText },
  { id: 'skillgap', label: 'Skill gap', icon: BarChart3 },
  { id: 'interview', label: 'Interview prep', icon: CalendarCheck },
]

export default function Sidebar({ activePage, onNavigate, profile }) {
  const [open, setOpen] = useState(false)

  return (
    <aside className={styles.sidebar}>
      <button className={styles.brand} onClick={() => onNavigate('home')}>
        <img className={styles.brandMark} src="/logo.jpg" alt="" />
        <span>Career<span>AI</span></span>
      </button>

      <nav className={styles.nav}>
        {NAV.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={`${styles.navItem} ${activePage === id ? styles.active : ''}`}
            onClick={() => onNavigate(id)}
          >
            <Icon size={20} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <button className={styles.profile} onClick={() => setOpen(v => !v)}>
        <span className={styles.avatar}>{profile.name?.[0]?.toUpperCase() || 'A'}</span>
        <span className={styles.profileText}>
          <strong>{profile.name}</strong>
          <small>{profile.targetRole || 'Student'}</small>
        </span>
        <ChevronDown size={17} />
      </button>

      {open && (
        <div className={styles.profileMenu}>
          <span>{profile.education || 'Education not specified'}</span>
          <button onClick={() => { setOpen(false); onNavigate('home') }}>
            Back to overview
          </button>
        </div>
      )}
    </aside>
  )
}