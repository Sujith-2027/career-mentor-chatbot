import { useState } from 'react'
import { Home, MessageCircle, FileText, BarChart3, CalendarCheck, Target, ChevronDown, Sparkles } from 'lucide-react'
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
        <span className={styles.brandMark}><Sparkles size={22} /></span>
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

      <div className={styles.progressCard}>
        <div className={styles.progressTitle}><Target size={19} /> Career progress</div>
        <p>Keep going! You’re building real career momentum.</p>
        <div className={styles.progressTrack}><span /></div>
        <strong>60%</strong>
        <ul>
          <li>✓ Resume reviewed</li>
          <li>✓ Skill gap analyzed</li>
          <li className={styles.todo}>○ Interview practice</li>
        </ul>
      </div>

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