import { useState, useEffect, useCallback } from 'react'
import Header from './Header'
import TaskInput from './TaskInput'
import FilterBar from './FilterBar'
import TaskList from './TaskList'
import TaskCounter from './TaskCounter'
import EmptyState from './EmptyState'
import { loadTasks, saveTasks } from '../utils/localStorage'
import { getTaskStats, filterTasks } from '../utils/taskHelpers'
import styles from '../styles/TaskApp.module.css'

function TaskApp() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')
  const [notification, setNotification] = useState(null)

  // Load tasks on mount
  useEffect(() => {
    const loadedTasks = loadTasks()
    setTasks(loadedTasks)
  }, [])

  // Save tasks whenever they change
  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  // Auto-hide notifications
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000)
      return () => clearTimeout(timer)
    }
  }, [notification])

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type })
  }

  const addTask = useCallback((title) => {
    if (!title.trim()) {
      showNotification('Task title cannot be empty', 'error')
      return
    }

    if (title.length > 200) {
      showNotification('Task title must be less than 200 characters', 'error')
      return
    }

    const isDuplicate = tasks.some(
      task => task.title.toLowerCase() === title.toLowerCase()
    )

    if (isDuplicate) {
      showNotification('This task already exists', 'error')
      return
    }

    const newTask = {
      id: `task_${Date.now()}`,
      title: title.trim(),
      completed: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }

    setTasks([newTask, ...tasks])
    showNotification('Task added successfully', 'success')
  }, [tasks])

  const deleteTask = useCallback((id) => {
    setTasks(tasks.filter(task => task.id !== id))
    showNotification('Task deleted', 'success')
  }, [tasks])

  const toggleTask = useCallback((id) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed, updatedAt: Date.now() } : task
      )
    )
  }, [tasks])

  const editTask = useCallback((id, newTitle) => {
    if (!newTitle.trim()) {
      showNotification('Task title cannot be empty', 'error')
      return false
    }

    if (newTitle.length > 200) {
      showNotification('Task title must be less than 200 characters', 'error')
      return false
    }

    const isDuplicate = tasks.some(
      task => task.id !== id && task.title.toLowerCase() === newTitle.toLowerCase()
    )

    if (isDuplicate) {
      showNotification('This task already exists', 'error')
      return false
    }

    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, title: newTitle.trim(), updatedAt: Date.now() } : task
      )
    )
    showNotification('Task updated', 'success')
    return true
  }, [tasks])

  const filteredTasks = filterTasks(tasks, filter)
  const stats = getTaskStats(tasks)

  return (
    <div className={styles.container}>
      <Header />

      <div className={styles.mainContent}>
        <TaskInput onAddTask={addTask} />

        {notification && (
          <div className={`${styles.notification} ${styles[notification.type]}`}>
            {notification.message}
          </div>
        )}

        {tasks.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <FilterBar activeFilter={filter} onFilterChange={setFilter} />
            {filteredTasks.length === 0 ? (
              <EmptyState filter={filter} />
            ) : (
              <TaskList
                tasks={filteredTasks}
                onDelete={deleteTask}
                onToggle={toggleTask}
                onEdit={editTask}
              />
            )}
            <TaskCounter stats={stats} />
          </>
        )}
      </div>
    </div>
  )
}

export default TaskApp
