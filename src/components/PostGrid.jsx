import { useState } from 'react'
import { useStore } from '../context'
import Modal from './Modal'
import Post from './Post'

function PostGrid({ posts, empty }) {
  const { deletePost } = useStore()
  const [openId, setOpenId] = useState(null)
  const open = posts.find((p) => p.id === openId)

  const remove = () => {
    if (window.confirm('Delete this post?')) deletePost(openId)
  }

  if (!posts.length) return <p className="status">{empty}</p>

  return (
    <>
      <div className="grid">
        {posts.map((post) => (
          <button key={post.id} onClick={() => setOpenId(post.id)}>
            <img src={post.image} alt={post.caption} />
            <span>
              <i className="bi bi-heart-fill" /> {post.likes}
              <i className="bi bi-chat-fill" /> {post.comments.length}
            </span>
          </button>
        ))}
      </div>

      {open && (
        <Modal title="Post" onClose={() => setOpenId(null)} wide>
          <Post post={open} />
          {open.userId === 'me' && <button className="danger" onClick={remove}>Delete post</button>}
        </Modal>
      )}
    </>
  )
}

export default PostGrid
