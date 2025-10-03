
import { Route, Routes } from 'react-router-dom'
import { Home } from './views/Home'
import Member from './views/management/Mamber'
import Trainers from './views/management/Trainers'
import Finance from './views/management/Finance'
import Security from './views/management/Security'

function App() {
  return (
    <>
      <Routes>
         <Route path='/' element={<Home/>}></Route>
         <Route path='/members' element={<Member/>}></Route>
         <Route path='/trainers' element={<Trainers/>}></Route>
         <Route path='/finance' element={<Finance/>}></Route>
         <Route path='/security' element={<Security/>}></Route>
      </Routes>
    </>
  )
}

export default App
