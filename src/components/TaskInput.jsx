import { useState } from 'react'
import styles from '../styles/TaskInput.module.css'

function TaskInput({ onAddTask }) {
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!inputValue.trim()) return

    setIsLoading(true)
    
    // Simulate slight delay for better UX feedback
    setTimeout(() => {
      onAddTask(inputValue)
      setInputValue('')
      setIsLoading(false)
    }, 50)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.inputWrapper}>
        <input
          type="text"
          className={styles.input}
          placeholder="Add a new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={isLoading}
          maxLength={200}
          aria-label="Add new task"
          autoComplete="off"
          autoFocus
        />
        <span className={styles.counter}>
          {inputValue.length}/200
        </span>
      </div>

      <button
        type="submit"
        className={styles.addButton}
        disabled={!inputValue.trim() || isLoading}
        aria-label="Add task"
      >
        {isLoading ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  )
}

export default TaskInput
