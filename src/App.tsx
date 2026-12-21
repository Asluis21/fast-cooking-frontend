import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import { DishesPage } from './pages/DishesPage'
import { SaveDishPage } from './pages/SaveDishPage'

function App() {

  return (

    <div className='container'>
      <Routes>
        <Route path="/" element={<Navigate to="/dishes" replace />} />
        <Route path="/dishes" element={<DishesPage />} />
        <Route path="/dish/:id/edit" element={<SaveDishPage />} />
        <Route path="/dish/create" element={<SaveDishPage />} />
      </Routes>
    </div>
  )
}

export default App
