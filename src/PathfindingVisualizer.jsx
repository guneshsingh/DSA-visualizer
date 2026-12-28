import { useState, useRef } from 'react'

const ROWS = 20
const COLS = 35
const START = { row: 10, col: 5 }
const END = { row: 10, col: 29 }

// builds a ROWS x COLS grid of cell objects
function createGrid() {
  const grid = []
  for (let r = 0; r < ROWS; r++) {
    const row = []
    for (let c = 0; c < COLS; c++) {
      row.push({ row: r, col: c, isWall: false })
    }
    grid.push(row)
  }
  return grid
}

function PathfindingVisualizer() {
  const [grid, setGrid] = useState(createGrid)
  const isMouseDown = useRef(false)      // is the mouse button held down?
  const addingWalls = useRef(true)       // true = drawing walls, false = erasing

  function isStartOrEnd(r, c) {
    return (r === START.row && c === START.col) || (r === END.row && c === END.col)
  }

  // returns a new grid with one cell's wall value changed
  function setWall(r, c, value) {
    if (isStartOrEnd(r, c)) return
    setGrid((prev) =>
      prev.map((row, ri) =>
        ri !== r ? row : row.map((cell, ci) => (ci !== c ? cell : { ...cell, isWall: value }))
      )
    )
  }

  function handleMouseDown(r, c) {
    isMouseDown.current = true
    addingWalls.current = !grid[r][c].isWall   // first cell decides: draw or erase
    setWall(r, c, addingWalls.current)
  }

  function handleMouseEnter(r, c) {
    if (!isMouseDown.current) return
    setWall(r, c, addingWalls.current)
  }

  function handleMouseUp() {
    isMouseDown.current = false
  }

  return (
    <div className="text-center pt-4 px-4">
      <h1 className="text-3xl font-bold mb-4">Pathfinding Visualizer</h1>

      <div className="flex justify-center gap-3 mb-4">
        <button
          onClick={() => setGrid(createGrid())}
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded"
        >
          Clear Walls
        </button>
      </div>

      <p className="text-sm text-slate-300 mb-3">Click and drag on the grid to draw walls. Drag over a wall to erase it.</p>

      <div className="overflow-x-auto">
        <div
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="inline-block select-none border border-slate-600"
        >
          {grid.map((row, r) => (
            <div key={r} className="flex">
              {row.map((cell, c) => {
                let color = 'bg-slate-900'
                if (cell.isWall) color = 'bg-slate-400'
                if (r === START.row && c === START.col) color = 'bg-green-500'
                if (r === END.row && c === END.col) color = 'bg-red-500'

                return (
                  <div
                    key={c}
                    onMouseDown={() => handleMouseDown(r, c)}
                    onMouseEnter={() => handleMouseEnter(r, c)}
                    className={`${color} w-6 h-6 border border-slate-700`}
                  ></div>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PathfindingVisualizer