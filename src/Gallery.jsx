import { useState } from 'react'
import './Gallery.css'

const initialItems = [
  { id: 0, pos: 0, url: 'https://tinyurl.com/4e6sb4eu' },
  { id: 1, pos: 1, url: 'https://tinyurl.com/2mj4ybmz' },
  { id: 2, pos: 2, url: 'https://tinyurl.com/y75eb7sx' },
  { id: 3, pos: 3, url: 'https://tinyurl.com/363twa27' },
  { id: 4, pos: 4, url: 'https://tinyurl.com/3cksf5nf' },
]

function Gallery() {
  const [items, setItems] = useState(initialItems)

  const shuffle = (item) => {
    const heroPos = Math.floor(items.length / 2)
    const heroIndex = items.findIndex(({ pos }) => pos === heroPos)
    const targetIndex = items.findIndex(({ id }) => id === item.id)
    const updated = [...items]
    ;[updated[targetIndex].pos, updated[heroIndex].pos] = [
      updated[heroIndex].pos,
      updated[targetIndex].pos,
    ]
    setItems(updated)
  }

  return (
    <ul className="gallery">
      {items.map((item) => (
        <li
          key={item.id}
          data-pos={item.pos}
          style={{
            translate: `calc(var(--width) * 0.2 * ${item.pos})`,
            backgroundImage: `url(${item.url})`,
          }}
          onClick={() => shuffle(item)}
        />
      ))}
    </ul>
  )
}

export default Gallery
