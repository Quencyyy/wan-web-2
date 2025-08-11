import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div id="app" style={{ color: '#fff', textAlign: 'center' }}>
      <h1>404 Not Found</h1>
      <p>這個路徑沒有對應的頁面。</p>
      <Link to="/" className="theme-link">← 回首頁</Link>
    </div>
  )
}
