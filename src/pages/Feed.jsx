import { useStore } from '../context'
import Post from '../components/Post'
import Stories from '../components/Stories'
import Suggestions from '../components/Suggestions'

function Feed() {
  const { posts, isFollowing } = useStore()
  const feed = posts
    .filter((p) => p.userId === 'me' || isFollowing(p.userId))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  return (
    <div className="home">
      <section className="feed">
        <Stories />
        {feed.length ? feed.map((post) => <Post key={post.id} post={post} />)
          : <p className="status">Follow someone to see their posts.</p>}
      </section>
      <Suggestions />
    </div>
  )
}

export default Feed
