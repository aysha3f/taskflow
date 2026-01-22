/**
 * Create a new task object
 * @param {string} title - Task title
 * @returns {Object} New task object
 */
export const createTask = (title) => {
  const now = Date.now();
  return {
    id: `task_${now}`,
    title: title.trim(),
    completed: false,
    createdAt: now,
    updatedAt: now,
  };
};

/**
 * Generate unique ID for tasks
 * @returns {string} Unique ID
 */
export const generateId = () => {
  return `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Validate task title
 * @param {string} title - Task title to validate
 * @returns {Object} { isValid, error }
 */
export const validateTaskTitle = (title) => {
  const trimmed = title.trim();
  
  if (!trimmed) {
    return { isValid: false, error: 'Task title cannot be empty' };
  }
  
  if (trimmed.length > 200) {
    return { isValid: false, error: 'Task title must be less than 200 characters' };
  }
  
  return { isValid: true, error: null };
};

/**
 * Filter tasks by status
 * @param {Array} tasks - Array of tasks
 * @param {string} filter - Filter type: 'all', 'active', 'completed'
 * @returns {Array} Filtered tasks
 */
export const filterTasks = (tasks, filter) => {
  switch (filter) {
    case 'active':
      return tasks.filter(task => !task.completed);
    case 'completed':
      return tasks.filter(task => task.completed);
    case 'all':
    default:
      return tasks;
  }
};

/**
 * Get task statistics
 * @param {Array} tasks - Array of tasks
 * @returns {Object} { total, active, completed }
 */
export const getTaskStats = (tasks) => {
  return {
    total: tasks.length,
    active: tasks.filter(task => !task.completed).length,
    completed: tasks.filter(task => task.completed).length,
  };
};

/**
 * Sort tasks by creation date (newest first)
 * @param {Array} tasks - Array of tasks
 * @returns {Array} Sorted tasks
 */
export const sortTasksByDate = (tasks) => {
  return [...tasks].sort((a, b) => b.createdAt - a.createdAt);
};
