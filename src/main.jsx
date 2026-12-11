import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, createHashRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import Root from './Root.jsx'
import App from './App.jsx'
import ThemePage from './ThemePage.jsx'
import ThemeSelectPage from './ThemeSelectPage.jsx'
import MapSelectPage from './MapSelectPage.jsx'
import InteriorSelectPage from './InteriorSelectPage.jsx'
import FaceSelectPage from './FaceSelectPage.jsx'
import EventsSelectPage from './EventsSelectPage.jsx'
import MapPage from './MapPage.jsx'
import InteriorPage from './InteriorPage.jsx'
import FacePage from './FacePage.jsx'
import EventsPage from './EventsPage.jsx'
import NotFound from './NotFound.jsx'
import Layout from './portfolio/Layout.jsx'
import HomePage from './portfolio/HomePage.jsx'
import WorksPage from './portfolio/WorksPage.jsx'
import WorkDetailPage from './portfolio/WorkDetailPage.jsx'

// VITE_ROUTER=hash：用 #/works 這種網址，給沒有伺服器重導的靜態主機（預覽頁、GitHub Pages）
const createRouter = import.meta.env.VITE_ROUTER === 'hash' ? createHashRouter : createBrowserRouter

const router = createRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'works', element: <WorksPage /> },
      { path: 'works/:slug', element: <WorkDetailPage /> },
    ],
  },
  // 舊版設計，保留在 /legacy 方便對照
  {
    element: <Root />,
    children: [
      { path: '/legacy', element: <App /> },
      { path: '/theme-select.html', element: <ThemeSelectPage /> },
      { path: '/map-select.html', element: <MapSelectPage /> },
      { path: '/interior-select.html', element: <InteriorSelectPage /> },
      { path: '/face-select.html', element: <FaceSelectPage /> },
      { path: '/events-select.html', element: <EventsSelectPage /> },
      { path: '/theme.html', element: <ThemePage /> },
      { path: '/map.html', element: <MapPage /> },
      { path: '/interior.html', element: <InteriorPage /> },
      { path: '/face.html', element: <FacePage /> },
      { path: '/events.html', element: <EventsPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
