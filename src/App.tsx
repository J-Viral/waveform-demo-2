import { useEffect } from 'react'
import { Demo } from './pages/demo'

/**
 * App Component
 *
 * Main application entry point.
 * Sets up dark mode and renders the demo page.
 */

function App() {
  useEffect(() => {
    // Force dark mode
    document.documentElement.classList.add('dark')
  }, [])

  return <Demo />
}

export default App
