import TeamCarousel from './TeamCarousel'
import './background.css'

function App() {
  const meteors = Array.from({ length: 15 }, (_, i) => (
    <div key={i} className={`meteor-${i + 1}`} />
  ))
  return (
    <>
      <div className="bg-overlay bg-1" />
      <div className="bg-overlay bg-2" />
      <div className="star" />
      {meteors}
      <div id="app">
        <TeamCarousel />
      </div>
    </>
  )
}

export default App
