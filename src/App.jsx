
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Principal from './Principal'
import Celebrar from './Celebrar'
import Navidad from './Navidad'
import Imagenes from './Imagenes'

function App() {
  return (
    <>
    <div>
      <h1>Navidad</h1>
    </div>
    <div>
      <h1>Menu de historia de Navidad</h1>
    </div>
  <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="/">Principal</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/Navidad">Navidad</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/Celebrar">Celebrar</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/Imagenes">Imagenes</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  
  <Routes>
    <Route path='/' element={<Principal/>}></Route>
    <Route path='/Celebrar' element={<Celebrar/>}></Route>
    <Route path='/Navidad' element={<Navidad/>}></Route>
    <Route path='/Imagenes' element={<Imagenes/>}></Route>
  </Routes>
  </>
  )
}
export default App
