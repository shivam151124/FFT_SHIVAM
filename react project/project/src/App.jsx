import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="counter-container">
      <h1>Counter</h1>
      <p className="counter-value" aria-live="polite">{count}</p>
      <div className="counter-actions">
        <button type="button" onClick={() => setCount((currentCount) => currentCount - 1)}>
          Decrement
        </button>
        <button type="button" onClick={() => setCount((currentCount) => currentCount + 1)}>
          Increment
        </button>
        <button
          type="button"
          className="zero-button"
          onClick={() => setCount(0)}
        >
          Zero
        </button>
      </div>
    </main>
  )
}

export default App
