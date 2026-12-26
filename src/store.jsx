import { useEffect, useState } from 'react'
import api from './api'
import { Store } from './context'

const KEYS = ['profile', 'users', 'posts', 'stories', 'highlights', 'following', 'followers']

// Loads everything from json-server once and shares it with all pages
export function StoreProvider({ children }) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    Promise.all(KEYS.map((key) => api.get(`/${key}`)))
      .then((results) => setData(Object.fromEntries(KEYS.map((key, i) => [key, results[i].data]))))
      .catch(() => setError(true))
  }, [])

  if (error) return <p className="status">Cannot reach the server. Stop the app and run <code>npm start</code>.</p>
  if (!data) return <p className="status">Loading…</p>

  const set = (key, change) => setData((old) => ({ ...old, [key]: change(old[key]) }))
  const failed = (err) => { console.error(err); alert('Could not save. Is the server running?') }

  const findUser = (id) => (id === 'me' ? data.profile : data.users.find((u) => u.id === id))
  const isFollowing = (id) => data.following.some((f) => f.id === id)

  const toggleFollow = (id) => {
    if (isFollowing(id)) {
      return api.delete(`/following/${id}`)
        .then(() => set('following', (list) => list.filter((f) => f.id !== id)))
        .catch(failed)
    }
    return api.post('/following', { id })
      .then(() => set('following', (list) => [...list, { id }]))
      .catch(failed)
  }

  // Update the screen first, then save
  const updateItem = (key, id, changes) => {
    set(key, (list) => list.map((item) => (item.id === id ? { ...item, ...changes } : item)))
    return api.patch(`/${key}/${id}`, changes).catch(failed)
  }

  const addItem = (key, item) =>
    api.post(`/${key}`, item)
      .then((res) => set(key, (list) => [res.data, ...list]))
      .catch(failed)

  const deletePost = (id) =>
    api.delete(`/posts/${id}`)
      .then(() => set('posts', (list) => list.filter((p) => p.id !== id)))
      .catch(failed)

  const saveProfile = (changes) =>
    api.patch('/profile', changes)
      .then((res) => set('profile', () => res.data))
      .catch(failed)

  const value = { ...data, findUser, isFollowing, toggleFollow, updateItem, addItem, deletePost, saveProfile }
  return <Store.Provider value={value}>{children}</Store.Provider>
}
