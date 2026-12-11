import { Link } from 'react-router-dom'
import WorkCard from './WorkCard'
import { categories, countByCategory, works } from './works'

export default function HomePage() {
  const latest = works.slice(0, 6)
  const stack = works.slice(0, 3)

  return (
    <>
      <section className="pf-hero">
        <div className="pf-container pf-hero-inner">
          <div className="pf-hero-text">
            <p className="pf-eyebrow">MINECRAFT · 方塊娃娃創作</p>
            <h1 className="pf-hero-title">
              把喜歡的角色，
              <br />
              做成方塊娃娃。
            </h1>
            <p className="pf-hero-lede">
              主題娃娃、地圖畫、內飾裝潢與臉譜創作。從飛天小女警到章魚P的原罪，已推出{' '}
              {works.length} 組主題娃娃系列。
            </p>
            <div className="pf-hero-actions">
              <Link to="/works" className="pf-btn pf-btn-primary">
                看全部作品
              </Link>
              <Link to="/#contact" className="pf-btn pf-btn-ghost">
                聯絡我
              </Link>
            </div>
          </div>

          <div className="pf-hero-stack" aria-hidden="true">
            {stack.map((w, i) => (
              <Link
                key={w.slug}
                to={`/works/${w.slug}`}
                tabIndex={-1}
                className={`pf-stack-item pf-stack-${i}`}
              >
                <img src={w.cover} alt="" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pf-section">
        <div className="pf-container">
          <div className="pf-section-head">
            <h2>最新作品</h2>
            <Link to="/works" className="pf-link-arrow">
              全部 {works.length} 件作品
            </Link>
          </div>
          <div className="pf-grid">
            {latest.map((w) => (
              <WorkCard key={w.slug} work={w} />
            ))}
          </div>
        </div>
      </section>

      <section className="pf-section">
        <div className="pf-container">
          <div className="pf-section-head">
            <h2>創作類別</h2>
          </div>
          <div className="pf-cats">
            {categories.map((c) => {
              const n = countByCategory(c.id)
              const body = (
                <>
                  <img src={c.cover} alt="" loading="lazy" />
                  <div className="pf-cat-label">
                    <strong>{c.name}</strong>
                    <span>{n > 0 ? `${n} 件作品` : '整理中'}</span>
                  </div>
                </>
              )
              return n > 0 ? (
                <Link key={c.id} to={`/works?c=${c.id}`} className="pf-cat">
                  {body}
                </Link>
              ) : (
                <div key={c.id} className="pf-cat is-empty">
                  {body}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="pf-section" id="about">
        <div className="pf-container pf-about">
          <div>
            <p className="pf-eyebrow">ABOUT</p>
            <h2>關於 WAN</h2>
          </div>
          <div className="pf-about-body">
            <p className="pf-placeholder">
              【這裡放自我介紹：從什麼時候開始做方塊娃娃、在哪個伺服器活動、擅長的風格、合作過的對象。兩三句就夠。】
            </p>
          </div>
        </div>
      </section>

      <section className="pf-section" id="contact">
        <div className="pf-container">
          <div className="pf-contact">
            <div>
              <h2>想合作或訂製娃娃？</h2>
              <p className="pf-muted">歡迎到 Discord 找我，或在遊戲內傳送到我的商店。</p>
            </div>
            <div className="pf-contact-actions">
              <a href="#" className="pf-btn pf-btn-primary">
                加入 Discord
              </a>
              <code className="pf-warp">/warp wan10jen</code>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
