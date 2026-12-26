import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context'
import Avatar from './Avatar'
import FollowButton from './FollowButton'

function Suggestions() {
  const { profile, users, isFollowing } = useStore()
  // Pick the list once, so a row does not vanish right after you click Follow
  const [list] = useState(() => [...users].sort((a, b) => isFollowing(a.id) - isFollowing(b.id)).slice(0, 5))

  return (
    <aside className="suggestions">
      <div className="user-row">
        <Avatar src={profile.avatar} size={44} />
        <Link to="/profile"><b>{profile.username}</b><small>{profile.name}</small></Link>
      </div>

      <p className="muted"><b>Suggested for you</b></p>

      {list.map((user) => (
        <div className="user-row" key={user.id}>
          <Avatar src={user.avatar} size={38} />
          <Link to={`/user/${user.id}`}><b>{user.username}</b><small>{user.name}</small></Link>
          <FollowButton id={user.id} link />
        </div>
      ))}
    </aside>
  )
}

export default Suggestions
