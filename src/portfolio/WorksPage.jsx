import { useSearchParams } from 'react-router-dom'
import WorkCard from './WorkCard'
import { categories, countByCategory, works } from './works'

export default function WorksPage() {
  const [params, setParams] = useSearchParams()
  const active = params.get('c') || 'all'
  const list = active === 'all' ? works : works.filter((w) => w.category === active)

  const select = (id) => setParams(id === 'all' ? {} : { c: id }, { replace: true })

  return (
    <section className="pf-section pf-page-top">
      <div className="pf-container">
        <p className="pf-eyebrow">WORKS</p>
        <h1 className="pf-page-title">作品</h1>

        <div className="pf-chips" role="tablist" aria-label="作品類別">
          <button
            type="button"
            role="tab"
            aria-selected={active === 'all'}
            className="pf-chip"
            onClick={() => select('all')}
          >
            全部 <span>{works.length}</span>
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={active === c.id}
              className="pf-chip"
              onClick={() => select(c.id)}
            >
              {c.name} <span>{countByCategory(c.id)}</span>
            </button>
          ))}
        </div>

        {list.length > 0 ? (
          <div className="pf-grid">
            {list.map((w) => (
              <WorkCard key={w.slug} work={w} />
            ))}
          </div>
        ) : (
          <div className="pf-empty">這個類別的作品還在整理中，很快就會放上來。</div>
        )}
      </div>
    </section>
  )
}
