import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ToyBox from './ToyBox'
import { categories, countByCategory, works } from './works'

// 依螢幕寬度決定一層放幾盒，好把盒子分層擺上層板
function useColumns() {
  const get = () => (window.innerWidth >= 1100 ? 4 : window.innerWidth >= 760 ? 3 : 2)
  const [cols, setCols] = useState(get)
  useEffect(() => {
    const onResize = () => setCols(get())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return cols
}

// 一層層板：捲到畫面裡才讓盒子一個個彈出來
function Shelf({ row, cols }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setShown(true)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`shelf${shown ? ' is-in' : ''}`} style={{ '--cols': cols }}>
      <div className="shelf-row">
        {row.map((w, i) => (
          <ToyBox key={w.slug} work={w} index={i} />
        ))}
      </div>
      <div className="shelf-plank" aria-hidden="true" />
    </div>
  )
}

export default function Cabinet({ id }) {
  const [params, setParams] = useSearchParams()
  const active = params.get('c') || 'all'
  const cols = useColumns()
  const list = active === 'all' ? works : works.filter((w) => w.category === active)

  const shelves = []
  for (let i = 0; i < list.length; i += cols) shelves.push(list.slice(i, i + cols))

  const select = (c) => setParams(c === 'all' ? {} : { c }, { replace: true, preventScrollReset: true })

  return (
    <section className="cab" id={id}>
      <div className="cab-head pf-container">
        <h2 className="cab-title">收藏櫃</h2>
        <div className="cab-tags" role="tablist" aria-label="作品類別">
          {[{ id: 'all', name: '全部' }, ...categories].map((c) => {
            const n = c.id === 'all' ? works.length : countByCategory(c.id)
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active === c.id}
                disabled={n === 0}
                className="cab-tag"
                onClick={() => select(c.id)}
              >
                <span className="cab-tag-name">{c.name}</span>
                <span className="cab-tag-n">{n > 0 ? n : '整理中'}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="cab-body pf-container">
        <div className="cab-awning" aria-hidden="true" />
        {shelves.map((row, i) => (
          // 換類別時 key 跟著變，盒子會重新彈出來
          <Shelf key={`${active}-${cols}-${i}`} row={row} cols={cols} />
        ))}
      </div>
    </section>
  )
}
