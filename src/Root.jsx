import { Outlet } from 'react-router-dom'
import './background.css'

export default function Root() {
  const meteors = Array.from({ length: 15 }, (_, i) => (
    <div key={i} className={`meteor-${i + 1}`} />
  ))

  return (
    <>
      <div className="bg-base" />
      <div className="bg-next" />
      <div className="star" />
      {meteors}
      <Outlet />
    </>
  )
}
