import { useMemo } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Portfolio from './pages/Portfolio'
import ProjectDetail from './pages/ProjectDetail'
import './App.css'

function App() {
  const routes = useMemo(() => [
    { path: '/', element: <Portfolio /> },
    { path: '/projects/:id', element: <ProjectDetail /> },
    { path: '*', element: <Navigate to="/" replace /> },
  ], [])

  return (
    <BrowserRouter>
      <Routes>
        {routes.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}
      </Routes>
    </BrowserRouter>
  )
}

export default App
