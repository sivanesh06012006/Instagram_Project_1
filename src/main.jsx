import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import { StoreProvider } from './store.jsx'
import Feed from './pages/Feed.jsx'
import Explore from './pages/Explore.jsx'
import Profile from './pages/Profile.jsx'
import ViewStory from './pages/ViewStory.jsx'
import './index.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Feed /> },
      { path: 'explore', element: <Explore /> },
      { path: 'profile', element: <Profile /> },
      { path: 'user/:userId', element: <Profile /> },
    ],
  },
  { path: '/story/:id', element: <ViewStory /> },
])

createRoot(document.getElementById('root')).render(
  <StoreProvider>
    <RouterProvider router={router} />
  </StoreProvider>,
)
