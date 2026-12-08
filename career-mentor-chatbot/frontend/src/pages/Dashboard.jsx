import { ArrowRight, Bell, BookOpen, BriefcaseBusiness, CalendarCheck, ChartNoAxesColumnIncreasing, Check, Compass, FileText, Layers, MessageCircle, Sparkles, Target, TrendingUp, UserRound } from 'lucide-react'
import styles from './Dashboard.module.css'

const actions = [
  { id: 'resume', title: 'Resume review', desc: 'Get thoughtful feedback and make your experience stand out.', cta: 'Review my resume', icon: FileText, tone: 'lavender' },
  { id: 'skillgap', title: 'Skill roadmap', desc: 'Find your skill gaps and build a practical learning plan.', cta: 'View my roadmap', icon: ChartNoAxesColumnIncreasing, tone: 'peach' },
  { id: 'interview', title: 'Interview practice', desc: 'Practice real questions and get ready to feel confident.', cta: 'Start a practice session', icon: CalendarCheck, tone: 'mint' },
]

export default function Dashboard({ profile, onNavigate }) {
  const firstName = profile.name.trim().split(/\s+/)[0]
  const prompts = ['Explore career paths', 'Prepare for an interview', 'Make a learning plan']

  return (
    <div className={styles.dashboard}>
      <header className={styles.topbar}>
        <div>
          <p className={styles.eyebrow}>YOUR CAREER, WITH A PLAN</p>
          <h1>Good afternoon, {firstName} <span>👋</span></h1>
          <p className={styles.subtitle}>Let’s make your next move a confident one.</p>
        </div>
        <div className={styles.topActions}>
          <button aria-label="Notifications"><Bell size={20} /></button>
          <div className={styles.topAvatar}><UserRound size={21} /></div>
        </div>
      </header>

      <div className={styles.heroRow}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <span className={styles.pill}><Sparkles size={14} /> YOUR NEXT CHAPTER</span>
            <h2>Your next move<br />starts here.</h2>
            <p>Personalized guidance to build in-demand skills, strengthen your resume, and feel ready for what’s next.</p>
            <button className={styles.primary} onClick={() => onNavigate('chat')}>
              Build my career plan <ArrowRight size={17} />
            </button>
          </div>

          <div className={styles.heroArt} aria-hidden="true">
            <div className={styles.sun} />
            <div className={`${styles.step} ${styles.stepOne}`} />
            <div className={`${styles.step} ${styles.stepTwo}`} />
            <div className={`${styles.step} ${styles.stepThree}`} />
            <div className={styles.person}>●<span /></div>
            <div className={styles.flag}>⚑</div>
            <div className={styles.plant}>✳</div>
          </div>
        </section>

        <aside className={styles.momentum}>
          <div className={styles.cardHeading}>
            <TrendingUp size={20} />
            <h3>Your momentum</h3>
          </div>
          <div className={styles.progressRing}>
            <div>
              <strong>3 <small>of 5</small></strong>
              <span>weekly goals</span>
            </div>
          </div>
          <ul>
            <li><Check /> Review and improve resume</li>
            <li><Check /> Analyze skill gap</li>
            <li><Check /> Complete interview practice</li>
            <li className={styles.pending}><span /> Learn a new skill (1 hr)</li>
            <li className={styles.pending}><span /> Explore a career path</li>
          </ul>
        </aside>
      </div>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2>Pick up where you left off</h2>
          <span>Small steps add up</span>
        </div>
        <div className={styles.actionGrid}>
          {actions.map(({ id, title, desc, cta, icon: Icon, tone }) => (
            <article key={id} className={`${styles.actionCard} ${styles[tone]}`}>
              <div className={styles.actionIcon}><Icon size={31} /></div>
              <div className={styles.actionText}>
                <h3>{title}</h3>
                <p>{desc}</p>
                <button onClick={() => onNavigate(id)}>
                  {cta} <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.mentor}>
        <div className={styles.mentorTitle}>
          <Sparkles size={21} />
          <div>
            <h2>Ask your mentor</h2>
            <p>Not sure where to start? Tell me what’s on your mind.</p>
          </div>
        </div>
        <button className={styles.chatPrompt} onClick={() => onNavigate('chat')}>
          <span>What would you like help with today?</span>
          <span className={styles.send}><ArrowRight size={18} /></span>
        </button>
        <div className={styles.promptRow}>
          {prompts.map((p, i) => (
            <button key={p} onClick={() => onNavigate('chat')}>
              {i === 0 ? <Compass size={17} /> : i === 1 ? <CalendarCheck size={17} /> : <Layers size={17} />}
              {' '}{p}
            </button>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <span><Target size={15} /> Your progress, at your pace.</span>
        <span><BookOpen size={15} /> Every career journey is different.</span>
      </footer>
    </div>
  )
}