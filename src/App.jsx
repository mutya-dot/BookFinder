import { Outlet } from 'react-router-dom'
import Navbar from './Components/Navbar'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="app-content">
        <Outlet />
      </main>
    </div>
  )
}

export default App