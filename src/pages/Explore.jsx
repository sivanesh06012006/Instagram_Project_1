import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context'
import Avatar from '../components/Avatar'
import FollowButton from '../components/FollowButton'
import PostGrid from '../components/PostGrid'

function Explore() {
  const { users, posts } = useStore()
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const results = users.filter((u) => `${u.username} ${u.name}`.toLowerCase().includes(q))

  return (
    <div className="narrow">
      <input className="search" type="search" placeholder="Search people" value={query} onChange={(e) => setQuery(e.target.value)} />

      {q ? (
        results.length ? results.map((user) => (
          <div className="user-row" key={user.id}>
            <Avatar src={user.avatar} size={44} />
            <Link to={`/user/${user.id}`}><b>{user.username}</b><small>{user.name}</small></Link>
            <FollowButton id={user.id} />
          </div>
        )) : <p className="status">No one found.</p>
      ) : (
        <PostGrid posts={posts.filter((p) => p.userId !== 'me')} empty="Nothing to explore yet." />
      )}
    </div>
  )
}

export default Explore
