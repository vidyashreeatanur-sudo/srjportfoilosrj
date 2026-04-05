import Navbar from './components/layouts/Navbar'
import Background from './components/layouts/Background'
import AppRoutes from './routes/AppRoutes'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 transition duration-300">
      <Navbar />
      <Background />
      <AppRoutes />
    </div>
  )
}

export default App