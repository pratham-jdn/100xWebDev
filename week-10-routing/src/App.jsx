
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

function App() {
  return <div>
    <BrowserRouter>
      <Routes>
        <Route path='blogs' element={<Blogs />} />
      </Routes>
    </BrowserRouter>  
  </div>
}

export default App
