import './App.css'
import { Routes, Route, Link } from 'react-router-dom'
import Bai1 from './components/bai1'
import Bai2 from './components/bai2'
import Bai2Details from './components/bai2details'
import Bai3 from './components/bai3'

function App() {
  return (
    <>
      <nav style={{ padding: '20px', borderBottom: '1px solid #ccc' }}>
        <Link to="/" style={{ marginRight: '20px' , textDecoration :'none' }}>Home</Link>
        <Link to="/bai1" style={{ marginRight: '20px' , textDecoration :'none'}}>Bài 1</Link>
        <Link to="/bai2" style={{ marginRight: '20px' , textDecoration :'none'}}>Bài 2</Link>
        <Link to="/bai3" style={{ marginRight: '20px' , textDecoration :'none'}}>Bài 3</Link>
      </nav>
      
      <Routes>
        <Route path="/bai1" element={<Bai1 />} />
        <Route path="/bai2" element={<Bai2 />} />
        <Route path="/bai2/:id" element={<Bai2Details />} />
        <Route path="/bai3" element={<Bai3 />} />
      </Routes>
    </>
  )
}

export default App
