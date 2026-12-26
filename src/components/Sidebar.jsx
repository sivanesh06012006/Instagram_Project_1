import { NavLink } from 'react-router-dom'
import { useStore } from '../context'
import Avatar from './Avatar'

function Sidebar({ theme, onToggleTheme, onCreate }) {
  const { profile } = useStore()

  return (
    <nav className="sidebar">
      <img className="logo" src="/images/logo.png" alt="Instagram" />
      <img className="logo-small" src="/images/icon.webp" alt="Instagram" />

      <NavLink to="/" end><i className="bi bi-house-door" /><span>Home</span></NavLink>
      <NavLink to="/explore"><i className="bi bi-search" /><span>Explore</span></NavLink>
      <button onClick={onCreate}><i className="bi bi-plus-square" /><span>Create</span></button>
      <NavLink to="/profile"><Avatar src={profile.avatar} size={26} /><span>Profile</span></NavLink>

      <button className="theme" onClick={onToggleTheme}>
        <i className={theme === 'light' ? 'bi bi-moon' : 'bi bi-sun'} />
        <span>{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
      </button>
    </nav>
  )
}

export default Sidebar
