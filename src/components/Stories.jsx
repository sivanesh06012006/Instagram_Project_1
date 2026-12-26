import { useNavigate } from 'react-router-dom'
import { useStore } from '../context'
import { readImage } from '../utils'
import Avatar from './Avatar'

function Stories() {
  const { profile, stories, findUser, addItem } = useStore()
  const navigate = useNavigate()
  const mine = stories.find((s) => s.userId === 'me')

  const addStory = async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    const image = await readImage(file)
    addItem('stories', { userId: 'me', image, seen: false })
  }

  return (
    <div className="stories">
      <div className="story-item">
        <div className="my-story">
          {mine ? (
            <button onClick={() => navigate(`/story/${mine.id}`)}>
              <Avatar src={profile.avatar} size={62} ring={mine.seen ? 'seen' : 'new'} />
            </button>
          ) : (
            <Avatar src={profile.avatar} size={68} />
          )}
          <label aria-label="Add story">
            <i className="bi bi-plus" />
            <input type="file" accept="image/*" hidden onChange={addStory} />
          </label>
        </div>
        <small>Your story</small>
      </div>

      {stories.filter((s) => s.userId !== 'me').map((story) => (
        <button className="story-item" key={story.id} onClick={() => navigate(`/story/${story.id}`)}>
          <Avatar src={findUser(story.userId).avatar} size={62} ring={story.seen ? 'seen' : 'new'} />
          <small>{findUser(story.userId).username}</small>
        </button>
      ))}
    </div>
  )
}

export default Stories
