import styles from '../styles/EmptyState.module.css'

function EmptyState({ filter = null }) {
  let message = 'Your task list is empty'
  let submessage = 'Create one to get started!'

  if (filter === 'active') {
    message = 'All tasks completed'
    submessage = 'Great work! 🎉'
  } else if (filter === 'completed') {
    message = 'No completed tasks yet'
    submessage = 'Complete some tasks to see them here'
  }

  return (
    <div className={styles.emptyState}>
      <div className={styles.icon}>📝</div>
      <h2 className={styles.message}>{message}</h2>
      <p className={styles.submessage}>{submessage}</p>
    </div>
  )
}

export default EmptyState
