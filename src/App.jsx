import { useEffect, useState } from 'react'
import { Outlet, ScrollRestoration } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import CreatePost from './components/CreatePost'

function App() {
  const [creating, setCreating] = useState(false)
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('theme') || 'light' } catch { return 'light' }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* storage blocked */ }
  }, [theme])

  return (
    <>
      <Sidebar
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        onCreate={() => setCreating(true)}
      />
      <main className="page"><Outlet /></main>
      {creating && <CreatePost onClose={() => setCreating(false)} />}
      <ScrollRestoration />
    </>
  )
}

export default App
