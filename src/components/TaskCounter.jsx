import styles from '../styles/TaskCounter.module.css'

function TaskCounter({ stats }) {
  return (
    <div className={styles.counter} role="status" aria-live="polite" aria-atomic="true">
      <div className={styles.content}>
        <p className={styles.text}>
          {stats.total === 0 ? (
            'No tasks yet'
          ) : (
            <>
              <span className={styles.active}>{stats.active}</span> active, 
              <span className={styles.completed}>{stats.completed}</span> completed
            </>
          )}
        </p>
      </div>
      {stats.total > 0 && (
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${(stats.completed / stats.total) * 100}%` }}
            aria-label={`${Math.round((stats.completed / stats.total) * 100)}% tasks completed`}
          />
        </div>
      )}
    </div>
  )
}

export default TaskCounter
