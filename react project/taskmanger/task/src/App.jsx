import { useEffect, useMemo, useState } from 'react'
import './App.css'

const STORAGE_KEY = 'task-manager-tasks'
const priorities = ['high', 'medium', 'low']

function loadTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY)
    if (!savedTasks) return []

    const parsedTasks = JSON.parse(savedTasks)
    if (!Array.isArray(parsedTasks)) return []

    return parsedTasks.filter(
      (task) =>
        task &&
        typeof task.id === 'string' &&
        typeof task.title === 'string' &&
        typeof task.completed === 'boolean' &&
        priorities.includes(task.priority),
    )
  } catch (error) {
    console.error('Unable to load saved tasks:', error)
    return []
  }
}

function Icon({ name, className = '' }) {
  const paths = {
    plus: <path d="M12 5v14M5 12h14" />,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4 4" /></>,
    list: <path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" />,
    clock: <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l2.5 1.5" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    edit: <path d="m14 5 5 5M4 20l4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z" />,
    trash: <path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    note: <><path d="M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" /><path d="M9 9h6M9 13h6M9 17h3" /></>,
  }

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  )
}

function TaskForm({ task, onClose, onSave }) {
  const [title, setTitle] = useState(task?.title ?? '')
  const [description, setDescription] = useState(task?.description ?? '')
  const [priority, setPriority] = useState(task?.priority ?? 'medium')

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  function handleSubmit(event) {
    event.preventDefault()
    const cleanTitle = title.trim()
    if (!cleanTitle) return

    onSave({
      ...(task ?? {}),
      title: cleanTitle,
      description: description.trim(),
      priority,
    })
  }

  return (
    <div className="dialog-backdrop" onMouseDown={onClose}>
      <section
        aria-labelledby="task-dialog-title"
        aria-modal="true"
        className="task-dialog"
        onMouseDown={(event) => event.stopPropagation()}
        role="dialog"
      >
        <div className="dialog-heading">
          <div>
            <p className="eyebrow">{task ? 'UPDATE YOUR LIST' : 'MAKE A LITTLE PLAN'}</p>
            <h2 id="task-dialog-title">{task ? 'Edit task' : 'New task'}</h2>
          </div>
          <button aria-label="Close dialog" className="icon-button" onClick={onClose} type="button">
            <Icon name="close" />
          </button>
        </div>

        <form className="task-form" onSubmit={handleSubmit}>
          <label htmlFor="task-title">Task name</label>
          <input
            autoFocus
            id="task-title"
            maxLength={100}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="What needs to get done?"
            required
            value={title}
          />

          <label htmlFor="task-description">
            A few details <span className="optional-label">Optional</span>
          </label>
          <textarea
            id="task-description"
            maxLength={300}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Add a note to future you..."
            rows={3}
            value={description}
          />

          <label htmlFor="task-priority">Priority</label>
          <select
            id="task-priority"
            onChange={(event) => setPriority(event.target.value)}
            value={priority}
          >
            <option value="high">High priority</option>
            <option value="medium">Medium priority</option>
            <option value="low">Low priority</option>
          </select>

          <div className="dialog-actions">
            <button className="button button-secondary" onClick={onClose} type="button">
              Cancel
            </button>
            <button className="button button-primary" type="submit">
              {task ? 'Save changes' : 'Add task'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

function TaskItem({ task, onDelete, onEdit, onToggle }) {
  const addedDate = task.createdAt
    ? new Date(task.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
    : 'Recently'

  return (
    <article className={`task-card ${task.completed ? 'is-completed' : ''}`}>
      <button
        aria-label={task.completed ? `Mark ${task.title} as pending` : `Mark ${task.title} as completed`}
        aria-pressed={task.completed}
        className="task-check"
        onClick={() => onToggle(task.id)}
        type="button"
      >
        {task.completed && <Icon name="check" />}
      </button>

      <div className="task-copy">
        <div className="task-title-row">
          <h3>{task.title}</h3>
          <span className={`priority-badge priority-${task.priority}`}>
            <span aria-hidden="true" className="priority-dot" />
            {task.priority}
          </span>
        </div>
        {task.description && <p className="task-description">{task.description}</p>}
        <p className="task-meta">
          <span>{task.completed ? 'Completed' : 'In progress'}</span>
          <span aria-hidden="true" className="meta-separator">/</span>
          Added {addedDate}
        </p>
      </div>

      <div className="task-actions">
        <button
          aria-label={`Edit ${task.title}`}
          className="icon-button"
          onClick={() => onEdit(task)}
          type="button"
        >
          <Icon name="edit" />
        </button>
        <button
          aria-label={`Delete ${task.title}`}
          className="icon-button delete-button"
          onClick={() => onDelete(task.id)}
          type="button"
        >
          <Icon name="trash" />
        </button>
      </div>
    </article>
  )
}

function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [activeFilter, setActiveFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [editingTask, setEditingTask] = useState(null)
  const [isCreatingTask, setIsCreatingTask] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch (error) {
      console.error('Unable to save tasks:', error)
    }
  }, [tasks])

  const completedCount = tasks.filter((task) => task.completed).length
  const pendingCount = tasks.length - completedCount

  const visibleTasks = useMemo(() => {
    const query = search.trim().toLowerCase()
    const priorityOrder = { high: 0, medium: 1, low: 2 }

    return tasks
      .filter((task) => {
        if (activeFilter === 'pending' && task.completed) return false
        if (activeFilter === 'completed' && !task.completed) return false
        return !query || `${task.title} ${task.description ?? ''}`.toLowerCase().includes(query)
      })
      .sort((first, second) => {
        if (first.completed !== second.completed) return Number(first.completed) - Number(second.completed)
        return priorityOrder[first.priority] - priorityOrder[second.priority]
      })
  }, [activeFilter, search, tasks])

  function closeForm() {
    setIsCreatingTask(false)
    setEditingTask(null)
  }

  function saveTask(taskData) {
    if (taskData.id) {
      setTasks((currentTasks) =>
        currentTasks.map((task) => task.id === taskData.id ? { ...task, ...taskData } : task),
      )
    } else {
      setTasks((currentTasks) => [
        {
          ...taskData,
          id: crypto.randomUUID(),
          completed: false,
          createdAt: new Date().toISOString(),
        },
        ...currentTasks,
      ])
    }
    closeForm()
  }

  function toggleTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const filterOptions = [
    { id: 'all', label: 'All tasks', count: tasks.length, icon: 'list' },
    { id: 'pending', label: 'In progress', count: pendingCount, icon: 'clock' },
    { id: 'completed', label: 'Completed', count: completedCount, icon: 'check' },
  ]

  const heading = activeFilter === 'all'
    ? 'Your tasks'
    : activeFilter === 'pending' ? 'In progress' : 'Completed'

  return (
    <main className="app-shell">
      <header className="topbar">
        <a aria-label="Daybook home" className="brand" href="/">
          <span className="brand-icon"><Icon name="note" /></span>
          <span>daybook<span className="brand-period">.</span></span>
        </a>
        <div className="topbar-caption"><span className="online-dot" /> A little progress, every day</div>
      </header>

      <div className="workspace">
        <aside className="sidebar">
          <div className="welcome-block">
            <p className="eyebrow">YOUR SPACE</p>
            <h1>Make room<br />for what matters.</h1>
            <p className="welcome-copy">Keep your day clear and your next step close.</p>
          </div>

          <div className="sidebar-divider" />
          <p className="eyebrow sidebar-label">OVERVIEW</p>
          <nav aria-label="Task filters" className="filter-list">
            {filterOptions.map((filter) => (
              <button
                aria-pressed={activeFilter === filter.id}
                className={`filter-button ${activeFilter === filter.id ? 'is-active' : ''}`}
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                type="button"
              >
                <Icon className="filter-icon" name={filter.icon} />
                <span>{filter.label}</span>
                <span className="filter-count">{filter.count}</span>
              </button>
            ))}
          </nav>

          <div className="sidebar-bottom">
            <span aria-hidden="true" className="quote-mark">“</span>
            <p>Small steps every day add up to big change.</p>
            <span className="quote-caption">A GENTLE REMINDER</span>
          </div>
        </aside>

        <section aria-labelledby="tasks-heading" className="main-panel">
          <div className="page-heading">
            <div>
              <p className="eyebrow date-label">
                {new Date().toLocaleDateString(undefined, {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                }).toUpperCase()}
              </p>
              <h2 id="tasks-heading">{heading}<span className="heading-period">.</span></h2>
              <p className="page-subtitle">A clear list is a clear mind.</p>
            </div>
            <button className="button button-primary add-task-button" onClick={() => setIsCreatingTask(true)} type="button">
              <Icon name="plus" />
              New task
            </button>
          </div>

          <div aria-label="Task summary" className="stats-row">
            <div className="stat-card stat-total">
              <span className="stat-icon"><Icon name="list" /></span>
              <div><span className="stat-label">Total tasks</span><strong>{tasks.length}</strong></div>
            </div>
            <div className="stat-card stat-pending">
              <span className="stat-icon"><Icon name="clock" /></span>
              <div><span className="stat-label">In progress</span><strong>{pendingCount}</strong></div>
            </div>
            <div className="stat-card stat-completed">
              <span className="stat-icon"><Icon name="check" /></span>
              <div><span className="stat-label">Completed</span><strong>{completedCount}</strong></div>
            </div>
          </div>

          <div className="tasks-toolbar">
            <div className="list-heading">
              <h3>{activeFilter === 'all' ? 'Your list' : activeFilter === 'pending' ? 'Still to do' : 'Nicely done'}</h3>
              <span className="task-total-label">{visibleTasks.length} {visibleTasks.length === 1 ? 'task' : 'tasks'}</span>
            </div>
            <label className="search-box">
              <Icon name="search" />
              <input
                aria-label="Search tasks"
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search tasks"
                type="search"
                value={search}
              />
            </label>
          </div>

          {visibleTasks.length > 0 ? (
            <div className="task-list">
              {visibleTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  onDelete={(taskId) => setTasks((current) => current.filter((item) => item.id !== taskId))}
                  onEdit={setEditingTask}
                  onToggle={toggleTask}
                  task={task}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-art"><Icon name="note" /></span>
              <h3>{search ? 'No matching tasks' : activeFilter === 'completed' ? 'Nothing completed yet' : activeFilter === 'pending' ? 'You’re all caught up' : 'A fresh start'}</h3>
              <p>{search
                ? 'Try another search or clear the search field.'
                : activeFilter === 'completed'
                  ? 'Finished tasks will find their home here.'
                  : activeFilter === 'pending'
                    ? 'Enjoy the breathing room, or add another task.'
                    : 'Add your first task and make today count.'}</p>
              {!search && activeFilter === 'all' && (
                <button className="button button-primary empty-add-button" onClick={() => setIsCreatingTask(true)} type="button">
                  <Icon name="plus" />
                  Create a task
                </button>
              )}
            </div>
          )}
        </section>
      </div>

      {(isCreatingTask || editingTask) && (
        <TaskForm onClose={closeForm} onSave={saveTask} task={editingTask} />
      )}
    </main>
  )
}

export default App