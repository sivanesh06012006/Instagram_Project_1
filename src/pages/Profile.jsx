import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useStore } from '../context'
import Avatar from '../components/Avatar'
import EditProfile from '../components/EditProfile'
import FollowButton from '../components/FollowButton'
import Modal from '../components/Modal'
import PostGrid from '../components/PostGrid'

function Profile() {
  const { userId = 'me' } = useParams()
  // key resets tabs and popups when you move to another profile
  return <ProfileView key={userId} userId={userId} />
}

function ProfileView({ userId }) {
  const { posts, highlights, following, followers, findUser, isFollowing } = useStore()
  const [tab, setTab] = useState('posts')
  const [editing, setEditing] = useState(false)
  const [list, setList] = useState(null) // "followers" | "following"
  const [highlight, setHighlight] = useState(null)

  const user = findUser(userId)
  if (!user) return <Navigate to="/" replace />

  const isMe = userId === 'me'
  const userPosts = posts.filter((p) => p.userId === userId)
  const shown = tab === 'saved' ? posts.filter((p) => p.saved) : userPosts

  // Sample data only has follower lists for your own account
  const followerCount = isMe ? followers.length : isFollowing(userId) ? 1 : 0
  const followingCount = isMe ? following.length : followers.some((f) => f.id === userId) ? 1 : 0
  const people = list ? (list === 'followers' ? followers : following) : []

  return (
    <div className="narrow">
      <header className="profile-head">
        <Avatar src={user.avatar} size={130} />
        <div>
          <div className="profile-title">
            <h2>{user.username}</h2>
            {isMe ? <button className="btn" onClick={() => setEditing(true)}>Edit profile</button>
              : <FollowButton id={userId} />}
          </div>
          <div className="stats">
            <span><b>{userPosts.length}</b> posts</span>
            <button disabled={!isMe} onClick={() => setList('followers')}><b>{followerCount}</b> followers</button>
            <button disabled={!isMe} onClick={() => setList('following')}><b>{followingCount}</b> following</button>
          </div>
          <b>{user.name}</b>
          <p className="bio">{user.bio}</p>
          {user.website && <a className="link" href={user.website} target="_blank" rel="noreferrer">{user.website}</a>}
        </div>
      </header>

      {isMe && (
        <div className="stories highlights">
          {highlights.map((h) => (
            <button className="story-item" key={h.id} onClick={() => setHighlight(h)}>
              <Avatar src={h.image} size={64} ring="seen" />
              <small>{h.title}</small>
            </button>
          ))}
        </div>
      )}

      <div className="tabs">
        <button className={tab === 'posts' ? 'active' : ''} onClick={() => setTab('posts')}><i className="bi bi-grid-3x3" /> Posts</button>
        {isMe && <button className={tab === 'saved' ? 'active' : ''} onClick={() => setTab('saved')}><i className="bi bi-bookmark" /> Saved</button>}
      </div>

      <PostGrid posts={shown} empty={tab === 'saved' ? 'Saved posts appear here.' : 'No posts yet.'} />

      {editing && <EditProfile onClose={() => setEditing(false)} />}

      {highlight && (
        <Modal title={highlight.title} onClose={() => setHighlight(null)}>
          <img className="full" src={highlight.image} alt={highlight.title} />
        </Modal>
      )}

      {list && (
        <Modal title={list === 'followers' ? 'Followers' : 'Following'} onClose={() => setList(null)}>
          {people.length === 0 && <p className="status">Nobody yet.</p>}
          {people.map(({ id }) => (
            <div className="user-row" key={id}>
              <Avatar src={findUser(id).avatar} size={40} />
              <Link to={`/user/${id}`}><b>{findUser(id).username}</b><small>{findUser(id).name}</small></Link>
              <FollowButton id={id} />
            </div>
          ))}
        </Modal>
      )}
    </div>
  )
}

export default Profile
