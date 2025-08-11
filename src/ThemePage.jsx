import { Link } from 'react-router-dom'
import Gallery from './Gallery'
import './index.css'

export default function ThemePage() {
  return (
    <div id="app">
      <Link to="/" className="theme-link">← 回首頁</Link>
      <Gallery />
    </div>
  )
}
