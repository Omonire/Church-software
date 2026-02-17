import FootballGame from './components/FootballGame'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-4">
      <FootballGame />
      <footer className="mt-12 text-gray-500 text-sm">
        CyberLive Football v1.0
      </footer>
    </div>
  )
}

export default App
