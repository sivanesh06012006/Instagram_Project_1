import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../context'
import { readImage } from '../utils'
import Modal from './Modal'

function CreatePost({ onClose }) {
  const { addItem } = useStore()
  const [image, setImage] = useState('')
  const [caption, setCaption] = useState('')
  const [location, setLocation] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  const choose = async (e) => {
    if (e.target.files[0]) setImage(await readImage(e.target.files[0]))
  }

  const share = async (e) => {
    e.preventDefault()
    setBusy(true)
    await addItem('posts', {
      userId: 'me', image, caption, location,
      likes: 0, liked: false, saved: false, comments: [],
      createdAt: new Date().toISOString(),
    })
    onClose()
    navigate('/')
  }

  return (
    <Modal title="Create new post" onClose={onClose}>
      <form className="form" onSubmit={share}>
        <label className="drop">
          {image ? <img src={image} alt="Preview" /> : <><i className="bi bi-image" />Choose a photo</>}
          <input type="file" accept="image/*" hidden onChange={choose} />
        </label>
        <textarea placeholder="Write a caption…" rows="3" value={caption} onChange={(e) => setCaption(e.target.value)} />
        <input placeholder="Add location" value={location} onChange={(e) => setLocation(e.target.value)} />
        <button className="btn primary" disabled={!image || busy}>{busy ? 'Sharing…' : 'Share'}</button>
      </form>
    </Modal>
  )
}

export default CreatePost
