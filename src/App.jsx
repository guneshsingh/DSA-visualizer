import { useState } from 'react'
import SortingVisualizer from './SortingVisualizer.jsx'
import PathfindingVisualizer from './PathfindingVisualizer.jsx'

function App() {
  const [mode, setMode] = useState('sorting')

  return (
    <div className="bg-slate-800 text-white min-h-screen font-sans">
      <nav className="flex justify-center gap-2 pt-4">
        <button
          onClick={() => setMode('sorting')}
          className={`px-4 py-2 rounded ${mode === 'sorting' ? 'bg-blue-600' : 'bg-slate-700 hover:bg-slate-600'}`}
        >
          Sorting
        </button>
        <button
          onClick={() => setMode('pathfinding')}
          className={`px-4 py-2 rounded ${mode === 'pathfinding' ? 'bg-blue-600' : 'bg-slate-700 hover:bg-slate-600'}`}
        >
          Pathfinding
        </button>
      </nav>

      {mode === 'sorting' ? <SortingVisualizer /> : <PathfindingVisualizer />}
    </div>
  )
}

export default App