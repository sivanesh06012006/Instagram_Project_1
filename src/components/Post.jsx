import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context'
import { timeAgo } from '../utils'
import Avatar from './Avatar'

function Post({ post }) {
  const { profile, findUser, updateItem } = useStore()
  const [text, setText] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [burst, setBurst] = useState(false)
  const user = findUser(post.userId)
  const link = post.userId === 'me' ? '/profile' : `/user/${post.userId}`

  const setLiked = (liked) => {
    if (liked !== post.liked) {
      updateItem('posts', post.id, { liked, likes: post.likes + (liked ? 1 : -1) })
    }
  }

  const doubleClick = () => {
    setLiked(true)
    setBurst(true)
    setTimeout(() => setBurst(false), 700)
  }

  const addComment = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    const comment = { id: `${Date.now()}`, username: profile.username, text: text.trim() }
    updateItem('posts', post.id, { comments: [...post.comments, comment] })
    setText('')
  }

  const comments = showAll ? post.comments : post.comments.slice(-2)
  const inputId = `comment-${post.id}`

  return (
    <article className="post">
      <header>
        <Link to={link}><Avatar src={user.avatar} size={36} /></Link>
        <div>
          <Link to={link}><b>{user.username}</b></Link>
          <span className="muted"> • {timeAgo(post.createdAt)}</span>
          {post.location && <small>{post.location}</small>}
        </div>
      </header>

      <div className="photo" onDoubleClick={doubleClick}>
        <img src={post.image} alt={post.caption} />
        {burst && <i className="bi bi-heart-fill burst" />}
      </div>

      <div className="actions">
        <button onClick={() => setLiked(!post.liked)} aria-label="Like">
          <i className={post.liked ? 'bi bi-heart-fill liked' : 'bi bi-heart'} />
        </button>
        <button onClick={() => document.getElementById(inputId).focus()} aria-label="Comment">
          <i className="bi bi-chat" />
        </button>
        <button className="save" onClick={() => updateItem('posts', post.id, { saved: !post.saved })} aria-label="Save">
          <i className={post.saved ? 'bi bi-bookmark-fill' : 'bi bi-bookmark'} />
        </button>
      </div>

      <b>{post.likes.toLocaleString()} likes</b>
      <p><b>{user.username}</b> {post.caption}</p>

      {post.comments.length > 2 && !showAll && (
        <button className="muted-btn" onClick={() => setShowAll(true)}>View all {post.comments.length} comments</button>
      )}
      {comments.map((c) => <p key={c.id}><b>{c.username}</b> {c.text}</p>)}

      <form className="comment-form" onSubmit={addComment}>
        <input id={inputId} value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a comment…" />
        {text.trim() && <button className="link">Post</button>}
      </form>
    </article>
  )
}

export default Post
