import TaskItem from './TaskItem'
import styles from '../styles/TaskList.module.css'

function TaskList({ tasks, onDelete, onToggle, onEdit }) {
  return (
    <ul className={styles.list} role="list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onToggle={onToggle}
          onEdit={onEdit}
        />
      ))}
    </ul>
  )
}

export default TaskList
