import { Link } from 'react-router-dom'
import Cabinet from './Cabinet'
import ToyBox from './ToyBox'
import { works } from './works'

export default function HomePage() {
  // 主打與時間軸用主題娃娃系列（works 依類別排，主題娃娃在最前面）
  const dollWorks = works.filter((w) => w.category === 'theme-doll')
  const featured = dollWorks[0] ?? works[0]
  const oldest = dollWorks[dollWorks.length - 1] ?? works[works.length - 1]
  const dolls = dollWorks.reduce((n, w) => n + (w.count ?? 0), 0)

  return (
    <>
      <section className="hero">
        <div className="pf-container hero-inner">
          <div className="hero-text">
            <p className="hero-sign">
              <span>WAN</span> TOY BOX
            </p>
            <h1 className="hero-title" aria-label="方塊娃娃收藏櫃">
              {/* 每個字分開，進場時一個個彈跳 */}
              {[...'方塊娃娃收藏櫃'].map((ch, i) => (
                <span key={i} style={{ '--i': i }} aria-hidden="true">
                  {ch}
                </span>
              ))}
            </h1>
            <p className="hero-lede">
              把喜歡的角色做成 Minecraft 方塊娃娃，一個系列一盒。從{oldest.title}到{featured.title}，櫃子裡已經擺了{' '}
              {works.length} 盒。
            </p>
            <ul className="hero-tags">
              <li>
                <strong>{works.length}</strong> 個系列
              </li>
              <li>
                <strong>{dolls}+</strong> 款娃娃
              </li>
              <li>
                最新 <strong>{featured.title}</strong>
              </li>
            </ul>
            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => document.getElementById('cabinet')?.scrollIntoView({ behavior: 'smooth' })}
              >
                逛逛收藏櫃
              </button>
              <Link to={`/works/${featured.slug}`} className="btn btn-ghost">
                打開最新一盒
              </Link>
            </div>
          </div>

          <div className="hero-stage">
            <div className="hero-halo" aria-hidden="true" />
            <span className="sparkle s1" aria-hidden="true" />
            <span className="sparkle s2" aria-hidden="true" />
            <span className="sparkle s3" aria-hidden="true" />
            <span className="sparkle s4" aria-hidden="true" />
            <div className="hero-box">
              <ToyBox work={featured} size="lg" />
            </div>
            <div className="hero-pedestal" aria-hidden="true" />
          </div>
        </div>
      </section>

      <Cabinet id="cabinet" />

      <section className="counter" id="about">
        <div className="pf-container counter-inner">
          <div className="counter-card">
            <p className="counter-kicker">櫃台</p>
            <h2>關於 WAN</h2>
            <p className="pf-placeholder">
              【這裡放自我介紹：從什麼時候開始做方塊娃娃、在哪個伺服器活動、擅長的風格、合作過的對象。兩三句就夠。】
            </p>
          </div>
          <div className="counter-card counter-contact" id="contact">
            <p className="counter-kicker">交流・合作</p>
            <h2>來 Discord 一起玩</h2>
            <p className="pf-muted">新作品、遊戲揪團、卡比同好都在這裡，合作邀約也歡迎直接來找我。</p>
            <ul className="contact-perks">
              <li>
                <strong>新作品搶先看</strong>
                <span>娃娃、唱片、臉譜的新系列都會先在群裡發表</span>
              </li>
              <li>
                <strong>遊戲揪團</strong>
                <span>各種聯機遊戲找人一起玩，不定期辦比賽</span>
              </li>
              <li>
                <strong>卡比愛好家</strong>
                <span>喜歡卡比就來，一堆可愛表符隨你用</span>
              </li>
            </ul>
            <div className="counter-actions">
              <a
                href="https://discord.gg/H7SsPu9FeM"
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                加入 Discord
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
