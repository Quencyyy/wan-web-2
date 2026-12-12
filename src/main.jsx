import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, createHashRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import Layout from './portfolio/Layout.jsx'
import HomePage from './portfolio/HomePage.jsx'
import WorksPage from './portfolio/WorksPage.jsx'
import WorkDetailPage from './portfolio/WorkDetailPage.jsx'
import NotFoundPage from './portfolio/NotFoundPage.jsx'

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
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
