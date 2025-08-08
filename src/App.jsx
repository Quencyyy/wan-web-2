import TeamCarousel from './TeamCarousel'
import './background.css'

function App() {
  const meteors = Array.from({ length: 15 }, (_, i) => (
    <div key={i} className={`meteor-${i + 1}`} />
  ))
  return (
    <>
      <div className="bg-base" />
      <div className="bg-next" />
      <div className="star" />
      {meteors}
      <div id="app">
        <a href="/theme.html" className="theme-link">主題娃娃</a>
        <TeamCarousel />
      </div>
    </>
  )
}

export default App
