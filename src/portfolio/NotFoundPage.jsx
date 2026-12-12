import { Link } from 'react-router-dom'

// 網址打錯，或是舊版網站的 .html 連結
export default function NotFoundPage() {
  return (
    <section className="notfound pf-container">
      <p className="notfound-code">404</p>
      <h1 className="notfound-title">這一格是空的</h1>
      <p className="pf-muted">找不到這個頁面，可能是網址打錯，或是舊版網站的連結。</p>
      <div className="notfound-actions">
        <Link to="/" className="btn btn-primary">
          回首頁
        </Link>
        <Link to="/works" className="btn btn-ghost">
          逛逛收藏櫃
        </Link>
      </div>
    </section>
  )
}
