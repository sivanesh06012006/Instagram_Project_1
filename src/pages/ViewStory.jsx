import { useEffect } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../context'
import Avatar from '../components/Avatar'

function ViewStory() {
  const { id } = useParams()
  const { stories, findUser, updateItem } = useStore()
  const navigate = useNavigate()

  // Your own story comes first
  const ordered = [...stories].sort((a, b) => (b.userId === 'me') - (a.userId === 'me'))
  const index = ordered.findIndex((s) => String(s.id) === id)
  const story = ordered[index]

  const go = (step) => {
    const next = ordered[index + step]
    navigate(next ? `/story/${next.id}` : '/', { replace: true })
  }

  useEffect(() => {
    if (story && !story.seen) updateItem('stories', story.id, { seen: true })
  }, [story, updateItem])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'Escape') navigate('/')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (!story) return <Navigate to="/" replace />
  const user = findUser(story.userId)

  return (
    <div className="viewer">
      <div className="viewer-card">
        <div className="bars">
          {ordered.map((s, i) => (
            <span key={s.id} className={i < index ? 'done' : ''}>
              {/* the CSS animation is the 5 second timer */}
              {i === index && <i onAnimationEnd={() => go(1)} />}
            </span>
          ))}
        </div>
        <header>
          <Avatar src={user.avatar} size={34} />
          <b>{user.username}</b>
          <button onClick={() => navigate('/')} aria-label="Close"><i className="bi bi-x-lg" /></button>
        </header>
        <img src={story.image} alt="" />
        <button className="tap left" onClick={() => go(-1)} aria-label="Previous"><i className="bi bi-chevron-left" /></button>
        <button className="tap right" onClick={() => go(1)} aria-label="Next"><i className="bi bi-chevron-right" /></button>
      </div>
    </div>
  )
}

export default ViewStory
