import styles from '../styles/FilterBar.module.css'

function FilterBar({ activeFilter, onFilterChange }) {
  const filters = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
  ]

  return (
    <nav className={styles.filterBar} role="tablist" aria-label="Filter tasks">
      {filters.map((f) => (
        <button
          key={f.value}
          className={`${styles.filterButton} ${activeFilter === f.value ? styles.active : ''}`}
          onClick={() => onFilterChange(f.value)}
          role="tab"
          aria-selected={activeFilter === f.value}
          aria-label={`Show ${f.label.toLowerCase()} tasks`}
        >
          {f.label}
        </button>
      ))}
    </nav>
  )
}

export default FilterBar
