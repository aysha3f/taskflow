import styles from '../styles/Header.module.css'

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.content}>
        <div className={styles.branding}>
          <h1 className={styles.title}>
            <span className={styles.logo}>✓</span>
            TaskFlow
          </h1>
          <p className={styles.subtitle}>Smart To-Do & Productivity Manager</p>
        </div>
      </div>
    </header>
  )
}

export default Header
