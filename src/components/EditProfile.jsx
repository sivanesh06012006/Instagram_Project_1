import { useState } from 'react'
import { useStore } from '../context'
import { readImage } from '../utils'
import Avatar from './Avatar'
import Modal from './Modal'

function EditProfile({ onClose }) {
  const { profile, saveProfile } = useStore()
  const [form, setForm] = useState(profile)

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const changePhoto = async (e) => {
    if (!e.target.files[0]) return
    const avatar = await readImage(e.target.files[0], 400)
    setForm((old) => ({ ...old, avatar }))
  }

  const submit = async (e) => {
    e.preventDefault()
    await saveProfile(form)
    onClose()
  }

  return (
    <Modal title="Edit profile" onClose={onClose}>
      <form className="form" onSubmit={submit}>
        <label className="change-photo">
          <Avatar src={form.avatar} size={90} />
          <span className="link">Change photo</span>
          <input type="file" accept="image/*" hidden onChange={changePhoto} />
        </label>
        <label>Username<input name="username" value={form.username} onChange={change} required /></label>
        <label>Name<input name="name" value={form.name} onChange={change} /></label>
        <label>Bio<textarea name="bio" rows="3" maxLength="150" value={form.bio} onChange={change} /></label>
        <label>Website<input name="website" type="url" placeholder="https://github.com/your-name" value={form.website} onChange={change} /></label>
        <button className="btn primary">Save</button>
      </form>
    </Modal>
  )
}

export default EditProfile
