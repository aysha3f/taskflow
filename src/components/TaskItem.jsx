import { useState, useRef, useEffect } from 'react'
import styles from '../styles/TaskItem.module.css'

function TaskItem({ task, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(task.title)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  const handleSaveEdit = () => {
    if (editValue.trim() === task.title) {
      setIsEditing(false)
      return
    }

    if (onEdit(task.id, editValue)) {
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditValue(task.title)
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSaveEdit()
    } else if (e.key === 'Escape') {
      handleCancel()
    }
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id)
    }
  }

  return (
    <li className={`${styles.item} ${task.completed ? styles.completed : ''}`}>
      <div className={styles.content}>
        <input
          type="checkbox"
          className={styles.checkbox}
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />

        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            className={styles.editInput}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            maxLength={200}
            aria-label="Edit task title"
          />
        ) : (
          <span className={styles.title}>{task.title}</span>
        )}
      </div>

      <div className={styles.actions}>
        {isEditing ? (
          <>
            <button
              className={`${styles.actionButton} ${styles.save}`}
              onClick={handleSaveEdit}
              aria-label="Save task"
              title="Save (Enter)"
            >
              Save
            </button>
            <button
              className={`${styles.actionButton} ${styles.cancel}`}
              onClick={handleCancel}
              aria-label="Cancel edit"
              title="Cancel (Escape)"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              className={`${styles.actionButton} ${styles.edit}`}
              onClick={() => setIsEditing(true)}
              aria-label={`Edit task "${task.title}"`}
              title="Edit (E)"
            >
              Edit
            </button>
            <button
              className={`${styles.actionButton} ${styles.delete}`}
              onClick={handleDelete}
              aria-label={`Delete task "${task.title}"`}
              title="Delete"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  )
}

export default TaskItem
