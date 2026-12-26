import { useStore } from '../context'

function FollowButton({ id, link }) {
  const { isFollowing, toggleFollow } = useStore()
  const following = isFollowing(id)
  const style = link ? 'link' : following ? 'btn' : 'btn primary'

  return (
    <button className={style} onClick={() => toggleFollow(id)}>
      {following ? 'Following' : 'Follow'}
    </button>
  )
}

export default FollowButton
